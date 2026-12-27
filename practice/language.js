import {
  tag,
  esc,
  measure,
  number,
  saveFile,
  complete,
  record,
} from "./common.js";
import {
  model,
  prepare,
  predict,
  generate,
  corpus,
  load,
} from "./transformer.js";
export function language(root, $) {
  let data,
    pack,
    initial,
    worker,
    seed = 11,
    compared = false;
  root.innerHTML =
    tag(
      2,
      "Kendi dil modelini eğit",
      "Büyük dil modellerinin (LLM) temel fikrini tek dikkat katmanlı küçük bir Transformer ile dene. Model yalnızca verdiğin metinden öğrenir. Genel amaçlı bir sohbet modeli değildir.",
    ) +
    `
 <div id="goals" class="goals"></div>
 <div class="columns"><article><h3>1 · Veriyi hazırla</h3>
 <p>Her satıra bir cümle yaz. Satırların %80’i eğitim, kalanı doğrulama için ayrılır. En az beş satır kullan.</p>
 <label>Türkçe örnekler veya kendi metnin<textarea id="raw" rows="6" spellcheck="false" maxlength="40000"></textarea></label>
 <div class="bar"><button class="main" id="prepare">Parçalara ayır</button><button id="reset">Örnek veri</button></div>
 <p id="invalid" role="status"></p><div id="parts"></div>
 <details><summary>Bir kelime nasıl öğrenilir?</summary><p>“mavi tekne” örneğinde önce “mavi” gösterilir. Modelin “tekne” için verdiği olasılık düşükse kayıp büyür. Geri yayılım, bu hataya hangi ağırlıkların ne kadar katkı yaptığını hesaplar. Adam algoritması ağırlıkları küçük adımlarla değiştirir.</p><p>Bu model son beş parçayı görür. Her parça 16 sayıyla temsil edilir. Sözlük en sık 125 parça ve üç özel simge içerir. Tanınmayan kelimeler aynı bilinmeyen simgesine dönüşür.</p></details></article>
 <article><h3>2 · Ağırlıkları güncelle</h3>
 <div class="bar"><label>Adım sayısı<select id="epochs"><option>30</option><option selected>100</option><option>250</option><option>500</option></select></label><label>Öğrenme hızı<select id="lr"><option>0.001</option><option selected>0.01</option><option>0.03</option></select></label></div>
 <p class="tiny">Her çalıştırma aynı başlangıçtan başlar. Bir ayarı değiştirerek doğrulama kaybını karşılaştır.</p>
 <div class="bar"><button disabled class="main" id="train">Eğitimi başlat</button><button disabled id="stop">Durdur</button></div>
 <p id="status" role="status">Önce veriyi parçalara ayır.</p>
 <div id="plot"></div><div id="metrics"></div>
 <small>Doğrulama kaybı, eğitimde kullanılmayan satırlardaki tahmin hatasını ölçer. Düşmesi iyidir. Eğitim kaybı düşerken doğrulama kaybı yükselirse model örnekleri ezberliyor olabilir.</small>
 </article></div>
 <article id="infer" hidden><h3>3 · Sonraki parçayı tahmin et</h3>
 <div class="columns"><div><label>Başlangıç metni<input id="prompt" maxlength="400" value="mavi"></label>
 <label>Sıcaklık · <output id="tempText"></output><input type="range" id="temp" min="0.2" max="2" step="0.1" value="1"></label>
 <p>Sıcaklığı düşürünce olası kelimeler öne çıkar. Artırınca seçim çeşitlenir. Ağırlıklar değişmez.</p>
 <div class="bar"><button id="generate" class="main">Metni tamamla</button><button id="export">Modeli indir</button></div>
 <output id="generated" class="sample"></output><p id="compare"></p></div>
 <div><b>Sıradaki parça için ilk beş tahmin</b><div id="dist"></div><h4>Hangi girdiye ne kadar dikkat etti?</h4><div id="attention"></div>
 <small>Dikkat, bağlamdaki parçaların karışıma ne kadar katıldığını gösterir. Tek başına kararın nedenini açıklamaz.</small></div></div>
 <a href="#ajan-kur">Ajan oluşturmaya geç →</a> · <a href="/minik-transformer/?lang=tr">Model dosyasını Minik Transformer’da aç ↗</a></article>`;
  $("raw").value = corpus(false);
  function goals() {
    $("goals").innerHTML = [
      "Bir veri kümesi hazırla",
      "Eğitimi tamamla",
      "Sıcaklığı değiştir ve üret",
    ]
      .map(
        (v, i) =>
          "<span>" +
          (record("dil-modeli" + i) ? "✓ " : i + 1 + ". ") +
          v +
          "</span>",
      )
      .join("");
  }
  goals();
  function busy(value) {
    for (const id of ["raw", "epochs", "lr", "prepare", "reset"])
      $(id).disabled = value;
    $("train").disabled = value || !data;
    $("stop").disabled = !value;
  }
  function clear() {
    data = pack = null;
    compared = false;
    busy(false);
    $("infer").hidden = true;
    for (const id of [
      "parts",
      "invalid",
      "metrics",
      "plot",
      "generated",
      "compare",
    ])
      $(id).textContent = "";
    $("status").textContent = "Önce veriyi parçalara ayır.";
  }
  $("raw").oninput = clear;
  $("reset").onclick = () => {
    clear();
    $("raw").value = corpus(false);
  };
  const token = (x) =>
    new Map([
      ["<pad>", "boş"],
      ["<end>", "bitiş"],
      ["<unk>", "bilinmeyen"],
    ]).get(x) || x;
  $("prepare").onclick = () => {
    clear();
    try {
      data = prepare($("raw").value);
      initial = model(data.vocab.length);
      const row =
        data.train.find((x) => x.ids.at(-1) > 0 && x.y > 2) || data.train[0];
      $("parts").innerHTML =
        '<div class="metrics">' +
        measure("Sözlük", data.vocab.length) +
        measure(
          "Ağırlık",
          Object.values(initial).reduce((n, a) => n + a.length, 0),
        ) +
        measure("Eğitim örneği", data.train.length) +
        measure("Doğrulama", data.valid.length) +
        '</div><small>Bağlam → hedef</small><div class="goals">' +
        row.ids
          .map((i) => "<span>" + esc(token(data.vocab[i])) + "</span>")
          .join("") +
        " → <b>" +
        esc(token(data.vocab[row.y])) +
        "</b></div>";
      $("prompt").value = data.vocab.includes("mavi")
        ? "mavi"
        : data.vocab[row.ids.at(-1)] || "";
      $("status").textContent = "Veri hazır. Her adımda 12 örnek işlenecek.";
      busy(false);
      complete("dil-modeli0");
      goals();
    } catch (e) {
      $("invalid").textContent =
        e.message === "lines"
          ? "5 ile 500 arasında dolu satır gir."
          : "Metni kısalt. En fazla 6.000 eğitim ve doğrulama örneği oluşturulabilir.";
    }
  };
  function graph(rows) {
    const max = Math.max(0.01, ...rows.flatMap((r) => [r.train, r.valid]));
    const points = (k) =>
      rows
        .map(
          (r) =>
            5 +
            (310 * r.step) / +$("epochs").value +
            "," +
            (125 - (120 * r[k]) / max),
        )
        .join(" ");
    $("plot").innerHTML =
      `<svg viewBox="0 0 320 132" role="img" aria-label="Kayıp eğrileri"><path stroke="var(--line)" d="M5 5V125H315M5 65H315" fill="none"/><polyline points="${points("train")}" stroke="var(--brand)" stroke-width="3" fill="none"/><polyline points="${points("valid")}" stroke="var(--cyan)" stroke-width="3" fill="none"/></svg><div class="bar"><b style="color:var(--brand)">Eğitim · ${number(rows.at(-1).train, 3)}</b><b style="color:var(--cyan)">Doğrulama · ${number(rows.at(-1).valid, 3)}</b></div>`;
  }
  function stop(message) {
    worker?.terminate();
    worker = null;
    busy(false);
    $("status").textContent = message;
  }
  $("stop").onclick = () => stop("Durduruldu. Yeniden başlatabilirsin.");
  $("train").onclick = () => {
    if (!data || worker) return;
    busy(true);
    pack = null;
    compared = false;
    $("infer").hidden = true;
    for (const id of ["plot", "metrics", "generated", "compare"])
      $(id).textContent = "";
    $("status").textContent = "Ağırlıklar hazırlanıyor…";
    worker = new Worker(new URL("./worker.js", import.meta.url), {
      type: "module",
    });
    worker.onerror = () =>
      stop("Eğitim başlatılamadı. Sayfayı yenileyip tekrar dene.");
    worker.onmessage = ({ data: r }) => {
      if (r.error) return stop("Eğitim başarısız. Veriyi kontrol et.");
      if (r.history) {
        graph(r.history);
        $("status").textContent =
          "Adım " + r.history.at(-1).step + " / " + $("epochs").value;
        return;
      }
      pack = r.model;
      const best = pack.history.find((x) => x.step === pack.epoch);
      stop(
        "Eğitim bitti. En düşük doğrulama kaybını veren " +
          pack.epoch +
          ". adım seçildi.",
      );
      $("metrics").innerHTML =
        '<div class="metrics">' +
        measure("İlk kayıp", number(pack.history[0].valid, 3)) +
        measure("En iyi kayıp", number(best.valid, 3)) +
        measure("Doğru ilk tahmin", "%" + number(best.hits * 100, 1)) +
        "</div>";
      $("infer").hidden = false;
      $("temp").value = 1;
      refreshPrediction();
      complete("dil-modeli1");
      goals();
    };
    worker.postMessage({
      text: $("raw").value,
      steps: +$("epochs").value,
      lr: +$("lr").value,
    });
  };
  function bars(items) {
    return items
      .map(
        ([k, p]) =>
          `<div class="prob"><span>${esc(token(k))}</span><progress max="1" value="${p}"></progress><small>%${number(p * 100, 1)}</small></div>`,
      )
      .join("");
  }
  function refreshPrediction() {
    if (!pack) return;
    const temp = +$("temp").value,
      prompt = $("prompt").value;
    $("tempText").textContent = number(temp);
    const { p, attention, ids } = predict(load(pack), pack.vocab, prompt, temp);
    const top = pack.vocab
      .map((x, i) => [x, p[i], i])
      .sort((a, b) => b[1] - a[1])
      .slice(0, 5);
    $("dist").innerHTML = bars(top);
    $("attention").innerHTML = bars(
      ids.map((i, n) => [pack.vocab[i], attention[n]]),
    );
    const before = predict(initial, pack.vocab, prompt, temp).p[top[0][2]];
    $("compare").textContent =
      "“" +
      token(top[0][0]) +
      "” olasılığı aynı sıcaklıkta eğitim öncesi %" +
      number(before * 100, 1) +
      ", eğitim sonrası %" +
      number(top[0][1] * 100, 1) +
      ".";
    $("generated").textContent = "";
  }
  $("temp").oninput = () => {
    compared = +$("temp").value !== 1;
    refreshPrediction();
  };
  $("prompt").oninput = refreshPrediction;
  $("generate").onclick = () => {
    const text = $("prompt").value;
    const result = generate(
      load(pack),
      pack.vocab,
      text,
      +$("temp").value,
      ++seed,
    );
    $("generated").textContent =
      result === text.trim()
        ? "Model bitiş simgesini seçti. Başka bir başlangıç dene."
        : result;
    if (compared) {
      complete("dil-modeli2");
      goals();
    }
  };
  $("export").onclick = () => saveFile(pack, "dil-modelim.json");
}

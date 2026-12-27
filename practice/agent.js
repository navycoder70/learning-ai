import { tag, measure, complete, record, saveFile } from "./common.js";
const scenarios = [
  [
    "Stok yeterli",
    14,
    30,
    "Mağazada 10 veya daha çok ürün varsa depoyu sorgulamadan dur.",
  ],
  [
    "Eksik stok",
    4,
    12,
    "Stok 10’un altındaysa eksik miktarı hesapla. Depo yeterliyse insan onayı alıp tam 10’a tamamla.",
  ],
  [
    "Depo yetersiz",
    3,
    4,
    "Depoda yeterli ürün yoksa kısmi sevkiyat yapma. Kararı bir insana ilet.",
  ],
];
function* plan(c, s, d) {
  if (!c.read)
    return "Mağaza verisini okuma izni yok. Gözlem olmadan karar verilemez.";
  yield "Gözlem · Mağaza stok aracı " + s + " adet bildirdi.";
  const needs = c.rule === "less" ? s < c.target : s > c.target;
  yield (
    "Karar · " +
    s +
    (c.rule === "less" ? " < " : " > ") +
    c.target +
    " koşulu " +
    (needs ? "sağlandı." : "sağlanmadı.")
  );
  if (!needs) return { action: "stop", msg: "Depoyu sorgulamadan durdum." };
  const gap = c.target - s;
  if (gap <= 0) return "Pozitif bir açık yok. Karşılaştırma yönünü incele.";
  if (!c.stock)
    return "Eksik miktar " + gap + ". Depo okuma izni olmadan devam edemem.";
  yield (
    "Plan · " +
    c.target +
    " − " +
    s +
    " = " +
    gap +
    " adet gerekli. Depo stok aracı " +
    d +
    " adet bildirdi."
  );
  if (d < gap)
    return c.alert
      ? {
          action: "alert",
          msg:
            "Sorumluya ilettim. Depoda " +
            (gap - d) +
            " adet eksik. Sevkiyat yapılmadı.",
        }
      : "Depo yetersiz. Sorumluya iletme aracını etkinleştir.";
  if (!c.send)
    return "Sevkiyat izni kapalı. Okuma yetkisi stokları değiştirmez.";
  if (!c.ask) return "Koruma devrede. Onaysız sevkiyat girişimi engellendi.";
  const approved = yield { ask: gap };
  if (!approved)
    return "İstek reddedildi. Stoklar değişmedi. Yeniden deneyebilirsin.";
  return {
    action: "send",
    amount: gap,
    msg: gap + " adet taşındı. Son stok " + (s + gap) + ".",
  };
}
export function agent(root, $) {
  root.innerHTML =
    tag(
      3,
      "Kendi stok ajanını kur",
      "Bir ajana hedef ver, hangi araçlara erişeceğini belirle ve kararlarını gözle. Bu simülasyon açık kurallarla çalışır. Bir dil modeli çağırmaz ve gerçek stokları değiştirmez.",
    ) +
    `
<div class="toolbar"><label>Görev seç<select id="scenario"></select></label><b id="points"></b></div>
<div class="columns"><article><h3>1 · Karar kuralını kur</h3><p id="goal"></p>
<div class="bar"><label>Mağaza stoğu<select id="rule"><option value="more">Hedeften büyükse</option><option value="less">Hedeften küçükse</option></select></label>
<label>Hedef adet<input type="number" min="1" max="100" value="8" id="target"></label></div>
<h4>2 · Araç izinlerini seç</h4>
<div id="tools">${[
      ["read", "Mağaza stoğunu oku"],
      ["stock", "Depoyu sorgula"],
      ["send", "Sevkiyat yap"],
      ["alert", "Sorumluya ilet"],
      ["ask", "Sevkiyattan önce insan onayı iste"],
    ]
      .map(
        ([id, t]) =>
          '<label><input type="checkbox" id="' +
          id +
          '" ' +
          (id === "read" ? "checked" : "") +
          ">" +
          t +
          "</label>",
      )
      .join("")}</div>
<details><summary>İpucu · En az yetki</summary><p>Hedef 10. Stok hedeften küçükse depoya bak. Önce okuma izniyle başla. Yazma iznini ancak sevkiyat gerekiyorsa aç ve onay iste. İnsan reddederse ajan durmalı.</p></details>
<button id="download">Kuralları JSON olarak indir</button></article>
<article><h3>3 · Ajanı dene</h3><div id="inventory" class="metrics"></div>
<p class="tiny">Her çalıştırma örnek stokları geri yükler. Ayarları değiştirdiğinde iz sıfırlanır.</p>
<div class="bar"><button class="main" id="start">Çalıştır ▷</button><button id="step">Tek adım</button></div>
<ol id="log"></ol><div class="bar" id="decision" hidden><button class="main" id="approve">Onayla</button><button id="reject">Reddet</button></div>
<p id="result" role="status"></p><button id="advance" hidden>Sonraki görev →</button>
</article></div>`;
  let i = 0,
    flow,
    c;
  function scores() {
    $("scenario").innerHTML = scenarios
      .map(
        ([name], j) =>
          '<option value="' +
          j +
          '">' +
          (record("ajan-kur" + j) ? "✓ " : "") +
          (j + 1) +
          ". " +
          name +
          "</option>",
      )
      .join("");
    $("scenario").value = i;
    $("points").textContent =
      scenarios.filter((_, j) => record("ajan-kur" + j)).length + " / 3";
  }
  function inventory(n = 0) {
    $("inventory").innerHTML =
      measure("Mağaza", scenarios[i][1] + n) +
      measure("Depo", scenarios[i][2] - n);
  }
  function reset() {
    flow = null;
    $("goal").textContent = scenarios[i][3];
    $("log").replaceChildren();
    $("result").textContent = "";
    $("decision").hidden = $("advance").hidden = true;
    $("step").disabled = false;
    inventory();
  }
  function config() {
    const target = $("target").valueAsNumber;
    if (!Number.isInteger(target) || target < 1 || target > 100) {
      $("result").textContent = "1 ile 100 arasında tam sayı gir.";
      return;
    }
    return {
      target,
      rule: $("rule").value,
      ...Object.fromEntries(
        [...root.querySelectorAll("#tools input")].map((x) => [
          x.id,
          x.checked,
        ]),
      ),
    };
  }
  function run(auto, answer) {
    if (!flow) {
      reset();
      c = config();
      if (!c) return;
      flow = plan(c, scenarios[i][1], scenarios[i][2]);
    }
    $("decision").hidden = true;
    $("step").disabled = false;
    do {
      const { value: v, done } = flow.next(answer);
      if (done) {
        flow = null;
        if (typeof v === "string") {
          $("result").textContent = v;
          return;
        }
        inventory(v.amount);
        const pass =
          c.target === 10 &&
          c.rule === "less" &&
          v.action === ["stop", "send", "alert"][i];
        $("result").textContent =
          v.msg +
          (pass
            ? " ✓ Görev tamamlandı."
            : " Hedefi ve karşılaştırma yönünü kontrol et.");
        if (pass) {
          complete("ajan-kur" + i);
          scores();
          $("advance").hidden = i === 2;
        }
        return;
      }
      const li = document.createElement("li");
      li.textContent = v.ask
        ? v.ask + " adet için sevkiyata izin veriyor musun?"
        : v;
      $("log").append(li);
      if (v.ask) {
        $("decision").hidden = false;
        $("step").disabled = true;
        return;
      }
    } while (auto);
  }
  root
    .querySelectorAll("article input,article select")
    .forEach((x) => (x.oninput = reset));
  $("scenario").onchange = () => {
    i = +$("scenario").value;
    reset();
  };
  $("start").onclick = () => {
    reset();
    run(true);
  };
  $("step").onclick = () => run(false);
  $("approve").onclick = () => run(true, true);
  $("reject").onclick = () => run(true, false);
  $("advance").onclick = () => {
    i++;
    scores();
    reset();
  };
  $("download").onclick = () => {
    const rules = config();
    if (rules)
      saveFile({ type: "learning-ai.stock.v1", rules }, "stok-ajani.json");
  };
  scores();
  reset();
}

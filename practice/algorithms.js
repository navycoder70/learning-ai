import { exercises } from "./exercises.js";
import { esc, tag, complete, count, record } from "./common.js";
export function algorithms(root, $) {
  let idx = 0,
    revision = 0;
  const starter = [
    "let toplam = 0;\nfor (const adet of veri) {\n  // Her adette toplamı güncelle\n}\nreturn toplam;",
    "if (veri.length === 0) return null;\nlet rekor = veri[0];\n// Sıradaki günlerle karşılaştır\nreturn rekor;",
  ];
  function run(code, cases) {
    return new Promise((resolve) => {
      const box = document.createElement("iframe");
      box.hidden = true;
      box.setAttribute("sandbox", "allow-scripts");
      const channel = new MessageChannel();
      const timer = setTimeout(
        () =>
          done({
            error: "Çalıştırıcı yanıt vermedi. Sayfayı yenileyip tekrar dene.",
          }),
        4500,
      );
      function done(result) {
        clearTimeout(timer);
        channel.port1.close();
        box.remove();
        resolve(result);
      }
      channel.port1.onmessage = (e) => done(e.data);
      box.onload = () =>
        box.contentWindow.postMessage({ code, cases }, "*", [channel.port2]);
      box.src = new URL("./runner.html", import.meta.url);
      root.append(box);
    });
  }
  function lesson(i) {
    idx = i;
    revision++;
    const [title, level, task, hint, why, complexity, cases, solution] =
      exercises[i];
    const key = "algoritma" + i;
    const draft = state.practiceDrafts?.[i];
    const initial =
      starter[i] || "// veri parametresini kullan. Sonucu return ile döndür.\n";
    root.innerHTML =
      tag(
        1,
        "Algoritma çöz",
        "Önce sonucu tahmin et. Sonra kendi çözümünü yaz, testlerden gelen karşı örneklerle düzelt.",
      ) +
      `
 <div class="toolbar"><label>Görev seç<select id="problem">${exercises.map(([name, l], j) => '<option value="' + j + '" ' + (i === j ? "selected" : "") + ">" + (record("algoritma" + j) ? "✓ " : "") + (j + 1) + ". " + name + " · " + l + "</option>").join("")}</select></label><strong id="score">${count("algoritma")} / 12</strong></div>
 <div class="columns"><article><div class="label">${level} · 10 XP</div><h3>${title}</h3><p>${task}</p><div class="sample">Girdi <code>${esc(JSON.stringify(cases[0][0]))}</code></div>
 <label>Bu girdiyle sonuç ne olur?<input id="guess" autocomplete="off" placeholder="Sayı, true, null, metin veya [dizi]"></label>
 <button id="check">Tahminimi kontrol et</button><p id="guessResult" role="status"></p>
 <details><summary>İpucu al</summary><p>${hint}</p></details>
 <details id="walk"><summary>Çözümü adım adım incele</summary><p>${why}</p><p>Örnek çözümün zamanı · ${complexity}</p><pre>${esc(solution)}</pre>
 <button id="trace">İlk örneği izle</button><ol id="steps"></ol></details></article>
 <article><div class="bar"><h3>Çözümün</h3><small>JavaScript</small></div><code>function coz(veri) {</code>
 <textarea id="code" rows="10" maxlength="12000" aria-label="Çözüm kodu" spellcheck="false" autocapitalize="off"></textarea><code>}</code>
 <p class="tiny">Fonksiyon gövdesini yaz. Bir değeri görmek için izle(deger) kullan. Taslak bu tarayıcıda saklanır.</p>
 <div class="bar"><button class="main" id="run">Testleri çalıştır ▷</button><button id="clear">Sıfırla</button></div>
 <div id="report" role="status"></div>
 <div id="cases"></div><button hidden id="next">Sonraki görev →</button></article></div>`;
    $("problem").onchange = (e) => lesson(+e.target.value);
    $("code").value = typeof draft === "string" ? draft : initial;
    $("code").oninput = () => {
      revision++;
      $("run").disabled = false;
      $("report").textContent = "";
      $("cases").replaceChildren();
      $("next").hidden = true;
      if (!state.practiceDrafts || typeof state.practiceDrafts !== "object")
        state.practiceDrafts = {};
      state.practiceDrafts[i] = $("code").value;
      save();
    };
    $("clear").onclick = () => {
      $("code").value = initial;
      $("code").oninput();
    };
    $("check").onclick = () => {
      const guess = $("guess").value.trim();
      let value = guess;
      try {
        value = JSON.parse(guess);
      } catch {}
      const pass = JSON.stringify(value) === JSON.stringify(cases[0][1]);
      $("guessResult").textContent = pass
        ? "Doğru! Şimdi tüm girdiler için çalışan kodu yaz."
        : "Tekrar dene. " + hint;
    };
    $("next").onclick = () => {
      if (i + 1 < exercises.length) lesson(i + 1);
      else location.hash = "dil-modeli";
    };
    $("trace").onclick = async () => {
      const node = $("steps");
      const res = await run(solution, [cases[0][0]]);
      node.innerHTML =
        (res.trace || [])
          .map((x) => "<li><code>" + esc(x) + "</code></li>")
          .join("") +
        "<li>Sonuç · " +
        esc(res.outputs?.[0]?.value ?? res.error) +
        "</li>";
    };
    $("run").onclick = async () => {
      const version = ++revision;
      $("run").disabled = true;
      $("report").textContent = "Sınır durumları deneniyor…";
      const res = await run(
        $("code").value,
        cases.map((row) => row[0]),
      );
      if (revision !== version) return;
      $("run").disabled = false;
      if (res?.error || !Array.isArray(res?.outputs)) {
        $("report").textContent = res?.error || "Kod sonucu okunamadı.";
        return;
      }
      let passed = 0;
      $("cases").innerHTML = cases
        .map(([input, expected], k) => {
          const out = res.outputs[k],
            expect = JSON.stringify(expected),
            ok = out?.value === expect;
          if (ok) passed++;
          return `<div class="case ${ok ? "ok" : "bad"}"><b>${ok ? "✓ Geçti" : "× Düzelt"} · ${k + 1}</b><code>${esc(JSON.stringify(input))}</code>Beklenen <code>${esc(expect)}</code> · Çıktın <code>${esc(out?.error ?? out?.value ?? "—")}</code></div>`;
        })
        .join("");
      $("report").textContent =
        passed +
        " / " +
        cases.length +
        " test geçti." +
        (passed === cases.length
          ? " Tebrikler!"
          : " İlk farklı sonucu incele.");
      if (Array.isArray(res.trace) && res.trace.length)
        $("cases").insertAdjacentHTML(
          "beforeend",
          "<h4>İlk testin işlem adımları</h4><pre>" +
            esc(res.trace.join("\n")) +
            "</pre>",
        );
      if (passed === cases.length) {
        complete(key);
        $("score").textContent = count("algoritma") + " / 12";
        $("next").hidden = false;
        if (i === 11) $("next").textContent = "Dil modeline geç →";
        const opt = $("problem").selectedOptions[0];
        if (!opt.text.startsWith("✓")) opt.text = "✓ " + opt.text;
      }
    };
  }
  lesson(idx);
}

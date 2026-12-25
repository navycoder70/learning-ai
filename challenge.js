const clues = [
  "Süre yaklaşık sabit bir hızla artıyor. Eğri eklemek burada test hatasını biraz yükseltiyor.",
  "Akşam satış hızı düşüyor. İkinci derece eğri bu yavaşlamayı izleyebiliyor.",
  "Yoğunluk arttıkça her ek istek grubu daha fazla gecikme yaratıyor.",
  "Öğle zirvesinden sonra talep azalıyor. Tek bir doğru iki yönü birden izleyemiyor.",
  "Boyut düzenli azalıyor. İki regresyonun sonuçları çok yakın. Yeni ölçümler sıralamayı değiştirebilir.",
  "Ekip büyürken üretim bir süre sonra yataylaşıyor. Bu aralıkta eğri daha iyi uyuyor.",
  "Belirgin bir eğilim yok. Sabit ortalama dalgalanmaları takip etmeye çalışmıyor.",
  "Altıncı gün kampanya yüzünden sıra dışı. Test hatasının büyük kısmını tek gün oluşturuyor.",
];
state.picks ??= {};
const guesses = Array.from(document.querySelectorAll('input[name="guess"]'));
const rounds = scenarios.map(([name], index) => {
  const button = document.createElement("button");
  button.onclick = () => openCase(index);
  button.setAttribute("aria-label", name);
  el("rounds").append(button);
  return button;
});
let currentCase;
function caseScores(index) {
  return runTool("compare_models", { dataset: index }).sort(
    (a, b) => a.mae - b.mae,
  );
}
function drawCase() {
  const [, input, output, , values] = scenarios[currentCase];
  const points = values.map((y, i) => ({
    x: i + 1,
    y,
    test: (i + 1) % 3 === 0,
  }));
  const visible = points.filter(
    (p) => !p.test || state.picks[currentCase] != null,
  );
  const degree = guesses.findIndex((radio) => radio.checked);
  const canvas = el("casePlot");
  canvas.setAttribute(
    "aria-label",
    input +
      " / " +
      output +
      " · " +
      visible.map((p) => p.x + " → " + p.y).join(", "),
  );
  plot(visible, evaluate(points, degree).predict, null, canvas);
}
function openCase(index) {
  currentCase = index;
  const [name, input, output, unit] = scenarios[index];
  const picked = state.picks[index];
  const solved = picked != null;
  let total = 0,
    correct = 0;
  rounds.forEach((button, i) => {
    const done = state.picks[i] != null;
    const win = done && caseScores(i)[0].id === state.picks[i];
    if (done) total++;
    if (win) correct++;
    button.textContent = i + 1 + (done ? (win ? " ✓" : " ×") : "");
    button.setAttribute("aria-pressed", String(index === i));
  });
  el("record").textContent =
    total + " / " + rounds.length + " görev · " + correct + " doğru";
  el("caseName").textContent = name;
  el("axes").textContent = input + " → " + output;
  guesses.forEach((radio, i) => {
    radio.checked = i === (picked ?? 1);
    radio.disabled = solved;
    radio.onchange = drawCase;
  });
  el("testLegend").hidden = !solved;
  el("judge").hidden = solved;
  el("nextCase").hidden = !solved;
  const next = rounds.findIndex((_, i) => state.picks[i] == null);
  el("nextCase").textContent = next < 0 ? "Yeni tur başlat" : "Sonraki görev →";
  el("verdict").replaceChildren();
  if (solved) {
    const scores = caseScores(index);
    const title = document.createElement("strong");
    title.textContent =
      scores[0].id === picked
        ? "Ajanla aynı modeli seçtin."
        : "Ajanın seçimi · " + scores[0].model;
    const report = document.createElement("p");
    report.textContent = scores
      .map((s) => s.model + " · " + fmt(s.mae) + " " + unit)
      .join("\n");
    el("verdict").append(title, report, clues[index]);
  }
  el("nextCase").onclick = () => {
    if (next < 0) {
      state.picks = {};
      save();
    }
    openCase(Math.max(0, next));
  };
  drawCase();
}
el("judge").onclick = () => {
  state.picks[currentCase] = guesses.findIndex((radio) => radio.checked);
  save();
  openCase(currentCase);
};
window.addEventListener("resize", drawCase);
openCase(
  Math.max(
    0,
    rounds.findIndex((_, i) => state.picks[i] == null),
  ),
);

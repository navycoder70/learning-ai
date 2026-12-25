function plot(points, predict, target, canvas = el("plot")) {
  const width = canvas.clientWidth;
  const height = 280;
  const scale = window.devicePixelRatio || 1;
  canvas.width = width * scale;
  canvas.height = height * scale;
  const ctx = canvas.getContext("2d");
  ctx.scale(scale, scale);
  const low = Math.floor(
    Math.min(0, ...points.map((p) => p.y), ...points.map((p) => predict(p.x))) -
      1,
  );
  const high = Math.ceil(
    Math.max(1, ...points.map((p) => p.y), ...points.map((p) => predict(p.x))) +
      1,
  );
  const x = (value) => 52 + ((value - 1) * (width - 70)) / 11;
  const y = (value) =>
    height - 32 - ((value - low) * (height - 53)) / (high - low);
  ctx.font = "12px system-ui";
  ctx.textAlign = "right";
  ctx.fillStyle = "#526860";
  ctx.strokeStyle = "#d9e4df";
  for (let i = 0; i <= 4; i++) {
    const tick = low + (i * (high - low)) / 4;
    ctx.fillText(fmt(Math.round(tick * 10) / 10), 47, y(tick) + 4);
    ctx.beginPath();
    ctx.moveTo(52, y(tick));
    ctx.lineTo(width - 16, y(tick));
    ctx.stroke();
  }
  ctx.textAlign = "center";
  for (const p of points) ctx.fillText(p.x, x(p.x), height - 8);
  ctx.strokeStyle = "#118364";
  ctx.lineWidth = 3;
  ctx.beginPath();
  for (let i = 0; i <= 220; i++) {
    const value = 1 + i / 20;
    ctx.lineTo(x(value), y(predict(value)));
  }
  ctx.stroke();
  for (const p of points) {
    ctx.beginPath();
    ctx.fillStyle = p.test ? "#c24b22" : "#123d37";
    if (p.test) ctx.rect(x(p.x) - 5, y(p.y) - 5, 10, 10);
    else ctx.arc(x(p.x), y(p.y), 5, 0, 2 * Math.PI);
    ctx.fill();
  }
  ctx.beginPath();
  if (target == null) return;
  ctx.arc(x(target), y(predict(target)), 10, 0, 2 * Math.PI);
  ctx.strokeStyle = "#7354ce";
  ctx.stroke();
}
const datasets = scenarios.map((s) => s[4].slice());
scenarios.forEach((s, i) => el("scenario").add(new Option(s[0], i)));
function loadScenario() {
  const index = el("scenario").selectedIndex;
  const [, input, output, unit, , challenge] = scenarios[index];
  el("challenge").textContent = challenge;
  el("inputName").textContent = input;
  el("outputName").textContent = output;
  el("data").replaceChildren();
  datasets[index].forEach((v, i) => {
    const label = document.createElement("label");
    label.textContent = i + 1 + " · " + ((i + 1) % 3 === 0 ? "Test" : "Eğitim");
    const field = document.createElement("input");
    field.type = "number";
    field.min = 0;
    field.max = 9999;
    field.required = true;
    field.value = v;
    field.oninput = () => {
      if (field.validity.valid) datasets[index][i] = field.valueAsNumber;
      updateStudio();
    };
    label.append(field);
    el("data").append(label);
  });
  updateStudio();
}
function updateStudio() {
  const invalid = !!el("data").querySelector(":invalid");
  el("invalid").hidden = !invalid;
  el("results").hidden = invalid;
  el("download").disabled = invalid;
  el("comparisonPanel").hidden = invalid;
  el("targetValue").textContent = fmt(el("target").valueAsNumber);
  if (invalid) return;
  const index = el("scenario").selectedIndex;
  const [name, input, output, unit] = scenarios[index];
  const points = datasets[index].map((y, i) => ({
    x: i + 1,
    y,
    test: (i + 1) % 3 === 0,
  }));
  const results = models.map((_, i) => evaluate(points, i));
  const degree = el("degree").selectedIndex;
  const target = el("target").valueAsNumber;
  const selected = results[degree];
  const prediction = selected.predict(target);

  el("prediction").textContent = fmt(prediction) + " " + unit;
  el("score").textContent = fmt(selected.error) + " " + unit;
  el("comparison").replaceChildren();
  results.forEach((result, i) => {
    const row = el("comparison").insertRow();
    if (i === degree) row.className = "chosen";
    for (const text of [models[i], fmt(result.training), fmt(result.error)])
      row.insertCell().textContent = text;
  });
  const gain = results[0].error - selected.error;
  el("insight").textContent =
    (Math.abs(gain) < 0.005
      ? "Test hatası sabit ortalamayla aynı düzeyde."
      : "Sabit ortalamaya göre test hatası " +
        fmt(Math.abs(gain)) +
        " " +
        unit +
        (gain > 0 ? " azaldı." : " arttı.")) +
    (prediction < 0
      ? " Negatif tahmin bu örnek için anlamlı olmayabilir."
      : "");
  plot(points, selected.predict, target);
  el("download").onclick = () => {
    const report = [
      "# Learning AI — " + name,
      "Örnek veriyle deney · " + models[degree],
      input + " = " + fmt(target) + " → " + output + " = " + fmt(prediction),
      el("insight").textContent,
      "Ortalama mutlak hata (" + unit + ")",
      "| Model | Eğitim | Test |",
      "|---|---:|---:|",
      ...results.map(
        (r, i) =>
          "| " +
          models[i] +
          " | " +
          fmt(r.training) +
          " | " +
          fmt(r.error) +
          " |",
      ),
      "",
      "| " + input + " | " + output + " | Küme | Tahmin | Mutlak hata |",
      "|---:|---:|---|---:|---:|",
      ...points.map((p) =>
        [
          "",
          p.x,
          p.y,
          p.test ? "Test" : "Eğitim",
          fmt(selected.predict(p.x)),
          fmt(Math.abs(p.y - selected.predict(p.x))),
          "",
        ]
          .join(" | ")
          .trim(),
      ),
      "",
      "Dört test gözlemiyle yapılan bu deney eğitim amaçlıdır. Yeni verideki başarıyı ölçmek için bağımsız bir değerlendirme gerekir.",
    ];
    const link = document.createElement("a");
    link.href = URL.createObjectURL(
      new Blob([report.join("\n")], { type: "text/markdown;charset=utf-8" }),
    );
    link.download = "learning-ai-deney.md";
    link.click();
    setTimeout(() => URL.revokeObjectURL(link.href), 1000);
  };
}
el("scenario").onchange = loadScenario;
el("degree").onchange = updateStudio;
el("target").oninput = updateStudio;
el("reset").onclick = () => {
  const i = el("scenario").selectedIndex;
  datasets[i] = scenarios[i][4].slice();
  loadScenario();
};
window.addEventListener("resize", updateStudio);
loadScenario();

const experiments = [
  [
    "Doğrusal regresyon",
    "Bir nokta ekle. En küçük kareler doğrusu ve MAE nasıl değişiyor?",
    3,
  ],
  [
    "K en yakın komşu",
    "Sorgu noktasını seç. Yakındaki K örnek oy kullanır.",
    0,
  ],
  [
    "K ortalama",
    "Merkezler en yakın noktaların ortalamasına gider. Bir adım ilerle.",
    1,
  ],
  [
    "Sinir ağı",
    "Sabit örnek ağırlıklarla ileri geçiş. Katmanların çıktıya etkisini izle.",
    13,
  ],
  [
    "Gradyan inişi",
    "Kayıp (x − 4)². Öğrenme oranı her adımda eğimden ne kadar çıkarılacağını belirler.",
    4,
  ],
  [
    "Aşırı öğrenme",
    "Polinom derecesini artır. Küçük eğitim hatası testte korunuyor mu?",
    2,
  ],
  [
    "BPE tokenizer",
    "Karakterlerden başla. En sık komşu çifti birleştirerek bu metne özel küçük bir sözlük eğit.",
    7,
  ],
  [
    "Gömme uzayı",
    "Elle verilen iki özellikte uzaklıkları karşılaştır. Yatay eksen teknoloji, dikey eksen canlılık.",
    14,
  ],
  [
    "Sıcaklık ve Top-P",
    "Sıcaklık olasılıkları yayar. Top-P toplam eşiğe ulaşan en olası adayları tutar.",
    7,
  ],
  [
    "RAG",
    "Metni parçalara ayır. Ortak sözcüklere göre en yakın parçayı bul ve alıntıla.",
    14,
  ],
  [
    "Transformer",
    "Tek başlı öz dikkat örneği. Harf uzunluğu ve sesli sayısından oluşan temsillerle son parçanın ilgisini hesapla.",
    13,
  ],
];
const chooser = buildSelect(
  "Deney",
  experiments.map((e) => e[0]),
  el("labChoice"),
);
let animation, points, centers, step, xValue, queryPoint, settings;
const distance = (a, b) => Math.hypot(a.x - b.x, a.y - b.y);
const nearest = (p, centers) =>
  centers.reduce(
    (best, q, i) => (distance(p, q) < distance(p, centers[best]) ? i : best),
    0,
  );
function softmax(values) {
  const exps = values.map((v) => Math.exp(v - Math.max(...values)));
  return exps.map((e) => e / exps.reduce((a, b) => a + b, 0));
}
function bpe(text, count) {
  let tokens = Array.from(text);
  for (let i = 0; i < count; i++) {
    const freq = new Map();
    for (let j = 1; j < tokens.length; j++) {
      const key = JSON.stringify([tokens[j - 1], tokens[j]]);
      freq.set(key, (freq.get(key) || 0) + 1);
    }
    const best = [...freq].sort((a, b) => b[1] - a[1])[0];
    if (!best || best[1] < 2) break;
    const [a, b] = JSON.parse(best[0]);
    const next = [];
    for (let j = 0; j < tokens.length; j++) {
      if (tokens[j] === a && tokens[j + 1] === b) {
        next.push(a + b);
        j++;
      } else next.push(tokens[j]);
    }
    tokens = next;
  }
  return tokens;
}
function polynomial(train, degree) {
  // Lagrange interpolation on the first degree+1 observations.
  const rows = train.slice(0, degree + 1);
  return (x) =>
    rows.reduce(
      (s, p) =>
        s +
        p.y *
          rows.reduce(
            (v, q) => (q === p ? v : (v * (x - q.x)) / (p.x - q.x)),
            1,
          ),
      0,
    );
}
function pause() {
  clearInterval(animation);
  animation = null;
  el("play").textContent = "Başlat";
}
function initLab() {
  pause();
  const i = chooser.selectedIndex;
  step = 0;
  xValue = 9;
  queryPoint = { x: 5, y: 5 };
  points = [2, 3, 1, 4, 7, 8, 6, 9].map((y, j) => ({
    x: j + 1,
    y,
    label: j < 4 ? 0 : 1,
  }));
  centers = [];
  el("pipeline").hidden = i !== 10;
  const controls = el("params");
  controls.replaceChildren();
  settings = [];
  el("purpose").textContent = experiments[i][1];
  function slider(title, min, max, value, increment = 1) {
    const label = node("label", title, controls);
    const input = node("input", "", label);
    Object.assign(input, { type: "range", min, max, step: increment, value });
    const display = node("output", value, label);
    input.oninput = () => {
      display.textContent = input.value;
      centers = [];
      drawLab();
    };
    settings.push(input);
  }
  if (i === 1) slider("K", 1, 7, 3, 2);
  if (i === 2) slider("Küme", 2, 4, 2);
  if (i === 3) {
    slider("Katman", 1, 5, 2);
    slider("Nöron", 1, 8, 4);
    const act = buildSelect(
      "Aktivasyon",
      ["Tanh", "ReLU", "Sigmoid"],
      controls,
    );
    act.onchange = drawLab;
    settings.push(act);
  }
  if (i === 4) slider("Öğrenme oranı", 0.02, 0.95, 0.12, 0.01);
  if (i === 5) slider("Derece", 1, 7, 2);
  if (i === 6) slider("Birleştirme", 0, 30, 4);
  if (i === 8) {
    slider("Sıcaklık", 0.1, 2, 1, 0.1);
    slider("Top-P", 0.1, 1, 0.9, 0.05);
  }
  if (i === 9) slider("Parça uzunluğu (kelime)", 3, 18, 6);
  if ([6, 9, 10].includes(i)) {
    const label = node("label", "Metin", controls);
    const input = node("textarea", "", label);
    input.maxLength = 420;
    input.value =
      i === 9
        ? "Kargo iki gün içinde teslim edilir. İade süresi toplam on dört gündür."
        : "yapay zekâ ile yeni bir yöntem";
    input.oninput = drawLab;
    settings.push(input);
    if (i === 9) {
      const q = node("input", "", node("label", "Soru", controls));
      q.value = "İade süresi nedir?";
      q.oninput = drawLab;
      settings.push(q);
    }
  }
  el("stepper").hidden = ![2, 4].includes(i);
  el("pointInputs").hidden = ![0, 1, 7].includes(i);
  el("related").onclick = () => openLesson(experiments[i][2]);
  drawLab();
}
function drawLab() {
  const i = chooser.selectedIndex;
  const [a, b, c] = settings.map((s) =>
    s.type === "range" ? s.valueAsNumber : s.value,
  );
  const canvas = el("experiment"),
    result = el("labOutput");
  canvas.hidden = i >= 6 && i !== 7;
  const w = canvas.clientWidth || 400;
  canvas.width = w * 2;
  canvas.height = 500;
  const ctx = canvas.getContext("2d");
  ctx.scale(2, 2);
  const pos = (p) => [15 + ((w - 30) * p.x) / 10, 235 - 22 * p.y];
  const colors = ["#4338ca", "#a83411", "#047857", "#9d174d"];
  function dot(p, color, r = 6) {
    ctx.beginPath();
    ctx.fillStyle = color;
    ctx.arc(...pos(p), r, 0, Math.PI * 2);
    ctx.fill();
  }
  function line(p, q, color = "#7c89ab") {
    ctx.strokeStyle = color;
    ctx.beginPath();
    ctx.moveTo(...pos(p));
    ctx.lineTo(...pos(q));
    ctx.stroke();
  }
  function curve(fn) {
    for (let j = 1; j <= 200; j++)
      line(
        { x: (j - 1) / 20, y: fn((j - 1) / 20) },
        { x: j / 20, y: fn(j / 20) },
        "#4f46e5",
      );
  }
  result.textContent = "";
  if (i === 0) {
    const fn = fit(points, 1);
    curve(fn);
    points.forEach((p) => dot(p, colors[2]));
    result.textContent =
      points.length +
      " nokta · MAE " +
      fmt(mean(points.map((p) => Math.abs(p.y - fn(p.x))))) +
      " · Eğim " +
      fmt(fn(1) - fn(0));
  }
  if (i === 1) {
    const near = points
      .slice()
      .sort((p, q) => distance(queryPoint, p) - distance(queryPoint, q))
      .slice(0, a);
    near.forEach((p) => line(queryPoint, p));
    points.forEach((p) => dot(p, colors[p.label]));
    const votes = near.filter((p) => p.label).length;
    dot(queryPoint, "#111827", 10);
    dot(queryPoint, colors[Number(votes > a / 2)]);
    result.textContent =
      "Mor " +
      (a - votes) +
      " · Turuncu " +
      votes +
      " → " +
      (votes > a / 2 ? "Turuncu" : "Mor");
  }
  if (i === 2) {
    if (!centers.length) centers = points.slice(0, a);
    points.forEach((p) => {
      const k = nearest(p, centers);
      line(p, centers[k]);
      dot(p, colors[k]);
    });
    centers.forEach((p, k) => {
      dot(p, colors[k], 11);
      dot(p, "white", 4);
    });
    result.textContent =
      "Adım " + step + " · Beyaz halkalı noktalar merkezleri gösterir.";
  }
  if (i === 3) {
    let prev = [{ x: 0, y: 5, value: 1 }];
    for (let l = 1; l <= a; l++) {
      const layer = [];
      for (let j = 0; j < b; j++) {
        const n = { x: (l * 10) / a, y: ((j + 0.5) * 10) / b };
        const z = mean(
          prev.map((p, k) => {
            line(p, n);
            return p.value * Math.cos(j + k + l);
          }),
        );
        n.value = [Math.tanh(z), Math.max(0, z), 1 / (1 + Math.exp(-z))][c];
        layer.push(n);
        dot(n, n.value >= 0 ? colors[0] : colors[1], 4 + 8 * Math.abs(n.value));
      }
      prev = layer;
    }
    result.textContent =
      "Son katman · " + prev.map((n) => fmt(n.value)).join(" / ");
  }
  if (i === 4) {
    curve((x) => (x - 4) ** 2 / 4);
    dot({ x: xValue, y: (xValue - 4) ** 2 / 4 }, colors[1], 9);
    result.textContent =
      "Adım " +
      step +
      " · x = " +
      fmt(xValue) +
      " · Kayıp " +
      fmt((xValue - 4) ** 2);
  }
  if (i === 5) {
    const fn = polynomial(points, a);
    curve(fn);
    points.forEach((p) => dot(p, colors[0]));
    const test = points
      .slice(0, -1)
      .map((p) => ({ x: p.x + 0.5, y: p.x + 0.5 }));
    test.forEach((p) => dot(p, colors[1]));
    const error = (rows) => fmt(mean(rows.map((p) => Math.abs(fn(p.x) - p.y))));
    result.textContent =
      "İlk " +
      (a + 1) +
      " noktadan geçen eğri · Eğitim MAE (mor) " +
      error(points) +
      " · Test MAE (turuncu) " +
      error(test);
  }
  if (i === 6) {
    const tokens = bpe(b, a);
    result.textContent =
      tokens.length +
      " token · " +
      tokens.map((t) => JSON.stringify(t)).join(" | ");
  }
  if (i === 7) {
    const words = [
      ["kedi", 1, 9],
      ["köpek", 2, 8],
      ["telefon", 8, 2],
      ["ekran", 7, 1],
      ["robot", 7, 5],
      ["ağaç", 1, 6],
    ];
    const vectors = words.map(([name, x, y]) => ({ name, x, y }));
    const closest = vectors
      .slice()
      .sort((p, q) => distance(queryPoint, p) - distance(queryPoint, q))[0];
    vectors.forEach((p) => {
      dot(p, colors[0]);
      ctx.fillText(p.name, ...pos({ ...p, y: p.y + 0.45 }));
    });
    dot(queryPoint, colors[1]);
    line(queryPoint, closest);
    result.textContent =
      "Grafikte konum seç. En yakın sözcük · " + closest.name;
  }
  if (i === 8) {
    const probs = softmax([3 / a, 2.5 / a, 2 / a, 1 / a]);
    let sum = 0;
    const kept = probs.map((p) => {
      if (sum >= b) return 0;
      sum += p;
      return p;
    });
    kept.forEach((p, j) => {
      node(
        "div",
        ["öğren", "dene", "yaz", "oku"][j] + " · %" + fmt((100 * p) / sum),
        result,
      );
      node("progress", "", result).value = p / sum;
    });
  }
  if (i === 9) {
    const split = (t) => t.toLocaleLowerCase("tr").match(/[\p{L}\d]+/gu) || [];
    const words = split(b),
      chunks = [];
    for (let j = 0; j < words.length; j += a)
      chunks.push(words.slice(j, j + a));
    const terms = new Set(split(c));
    const ranked = chunks
      .map((parts) => ({
        text: parts.join(" "),
        score: [...new Set(parts)].filter((t) => terms.has(t)).length,
      }))
      .sort((x, y) => y.score - x.score);
    result.textContent =
      ranked.map((p) => p.score + " eşleşme · " + p.text).join("\n") +
      "\nYanıt için alıntı · " +
      (ranked[0]?.score ? ranked[0].text : "Ortak sözcük bulunamadı.");
  }
  if (i === 10) {
    const tokens = bpe(a.trim(), 8)
      .filter((t) => t.trim())
      .slice(0, 12);
    if (!tokens.length) {
      result.textContent = "Bir cümle yaz.";
      return;
    }
    const vectors = tokens.map((t) => [
      Math.min(t.length, 12) / 10,
      (t.match(/[aeıioöuü]/gi) || []).length / 10,
    ]);
    const [u, v] = vectors.at(-1);
    const attention = softmax(
      vectors.map(([x, y]) => (x * u + y * v) / Math.sqrt(2)),
    );
    const output = [0, 1].map((k) =>
      attention.reduce((s, p, j) => s + p * vectors[j][k], 0),
    );
    const probs = softmax([output[0], 2.5 * output[1]]);
    const stages = [
      [
        "Belirteçler",
        tokens.map((t) => JSON.stringify(t)).join("  "),
        "Sekiz BPE birleşimi uygula ve ilk 12 boş olmayan parçayı al.",
      ],
      [
        "Gömme",
        vectors
          .map((v, j) => tokens[j] + " → [" + v.join(", ") + "]")
          .join("\n"),
        "Uzunluk ve sesli harf sayısını ona böl. Bu örnekte uzunluk 12 ile sınırlı.",
      ],
      [
        "Dikkat",
        attention.map((p, j) => tokens[j] + " · %" + fmt(p * 100)).join("\n"),
        "Son parçayı sorgu kabul et. İç çarpımları √2 ile ölçekle ve softmax uygula.",
      ],
      [
        "Olasılıklar",
        "öğren %" + fmt(100 * probs[0]) + " · uygula %" + fmt(100 * probs[1]),
        "Ağırlıklı ortalamanın ikinci bileşenini 2,5 ile çarp. İki puanı softmax ile olasılığa dönüştür.",
      ],
      [
        "Örnek çıktı",
        a + " " + (probs[0] >= probs[1] ? "öğren" : "uygula"),
        "İki sözcüklük örnek sözlükten yüksek olasılıklı sözcüğü seç. Ağırlıklar eğitim amaçlı elle verildi.",
      ],
    ];
    const [name, text, detail] = stages[step];
    result.textContent = name + "\n" + text + "\n\n" + detail;
    el("pipeline").replaceChildren();
    stages.forEach(([name], j) => {
      const control = action(
        name,
        () => {
          step = j;
          drawLab();
          el("pipeline").children[j].focus();
        },
        el("pipeline"),
      );
      control.setAttribute("aria-pressed", String(step === j));
    });
  }
}
function tick() {
  step++;
  if (chooser.selectedIndex === 4)
    xValue -= settings[0].valueAsNumber * 2 * (xValue - 4);
  else
    centers = centers.map((q, i) => {
      const group = points.filter((p) => nearest(p, centers) === i);
      return group.length
        ? { x: mean(group.map((p) => p.x)), y: mean(group.map((p) => p.y)) }
        : q;
    });
  drawLab();
  if (step >= 40) pause();
}
function addPoint(p) {
  if (chooser.selectedIndex === 0) points.push(p);
  else queryPoint = p;
  drawLab();
}
el("experiment").onclick = (e) => {
  if (![0, 1, 7].includes(chooser.selectedIndex)) return;
  const clamp = (n) => Math.min(10, Math.max(0, n));
  addPoint({
    x: clamp((10 * (e.offsetX - 15)) / (e.target.clientWidth - 30)),
    y: clamp((235 - e.offsetY) / 22),
  });
};
el("place").onclick = () =>
  addPoint({ x: el("px").valueAsNumber, y: el("py").valueAsNumber });
el("play").onclick = () => {
  if (animation) return pause();
  animation = setInterval(tick, 600);
  el("play").textContent = "Duraklat";
};
el("tick").onclick = tick;
chooser.onchange = initLab;
el("restoreLab").onclick = initLab;
addEventListener("resize", drawLab);
addEventListener("hashchange", () => {
  pause();
  drawLab();
});
initLab();

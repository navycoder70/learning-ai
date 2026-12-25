const scenarios = [
  [
    "Bisikletli kurye",
    "Mesafe (km)",
    "Süre (dk)",
    "dk",
    [7, 10, 13, 18, 19, 23, 28, 29, 34, 37, 39, 44],
    "4 km yolculuğu 40 dakikaya çıkar. Tek bir gecikme diğer tahminleri nasıl etkiliyor?",
  ],
  [
    "Kahve dükkânı",
    "Açık kalma süresi (saat)",
    "Satılan kahve (adet)",
    "adet",
    [8, 18, 31, 47, 61, 74, 92, 99, 105, 108, 109, 110],
    "Son saatlerde satışlar yavaşlıyor. Hangi model bu değişimi yakalıyor?",
  ],
  [
    "Bulut sunucusu",
    "İstek (bin/sn)",
    "Gecikme (ms)",
    "ms",
    [12, 14, 19, 22, 33, 46, 57, 75, 94, 112, 137, 159],
    "Trafik iki katına çıktığında gecikme de iki katına mı çıkıyor? 5 ve 10 değerlerini karşılaştır.",
  ],
  [
    "Bisiklet kiralama",
    "Saat (08.00 sonrası)",
    "Kiralama (adet)",
    "adet",
    [5, 14, 24, 31, 37, 39, 38, 35, 28, 21, 15, 7],
    "Öğle saatlerindeki zirveyi doğrusal model neden kaçırıyor?",
  ],
  [
    "Video sıkıştırma",
    "Sıkıştırma düzeyi",
    "Dosya boyutu (MB)",
    "MB",
    [122, 113, 105, 93, 87, 78, 68, 57, 50, 39, 30, 22],
    "Eğimi negatif yapan ilişkiyi kendi cümlelerinle açıkla.",
  ],
  [
    "Kargo deposu",
    "Ekip büyüklüğü (kişi)",
    "Paket (adet/saat)",
    "adet/saat",
    [17, 29, 45, 61, 75, 85, 90, 91, 90, 93, 91, 94],
    "Paketleme alanı sınırlı. 12 kişilik ekibin sonucunu hangi model daha iyi tahmin ediyor?",
  ],
  [
    "Sensör deneyi",
    "Ölçüm sırası",
    "Sıcaklık (°C)",
    "°C",
    [21, 20, 22, 19, 21, 20, 22, 19, 21, 20, 22, 19],
    "Ölçümler ortalama çevresinde dalgalanıyor. Daha karmaşık bir model işe yarıyor mu?",
  ],
  [
    "Bilet satışı",
    "Gün",
    "Satış (adet)",
    "adet",
    [15, 19, 20, 25, 28, 78, 34, 37, 43, 47, 48, 52],
    "Altıncı gün kampanya yapıldı. Satışı 31 olarak değiştirip karşılaştır.",
  ],
];
const models = ["Sabit ortalama", "Doğrusal", "İkinci derece"];
const fmt = (n) => n.toLocaleString("tr-TR", { maximumFractionDigits: 2 });
const mean = (values) => values.reduce((sum, n) => sum + n, 0) / values.length;
// Sabit, doğrusal ve karesel terimleri eğitim noktalarında dikleştir.
function fit(train, degree) {
  const average = (fn) => mean(train.map(({ x, y }) => fn(x, y)));
  const center = average((x) => x);
  const centered = (x) => x - center;
  const variance = average((x) => centered(x) ** 2);
  const skew = average((x) => centered(x) ** 3) / variance;
  const quadratic = (x) => centered(x) ** 2 - variance - skew * centered(x);
  const base = average((x, y) => y);
  const slope = degree >= 1 ? average((x, y) => centered(x) * y) / variance : 0;
  const curve =
    degree === 2
      ? average((x, y) => quadratic(x) * y) / average((x) => quadratic(x) ** 2)
      : 0;
  return (x) => base + slope * centered(x) + curve * quadratic(x);
}
function evaluate(points, degree) {
  const train = points.filter((p) => !p.test);
  const test = points.filter((p) => p.test);
  const predict = fit(train, degree);
  const mae = (rows) => mean(rows.map((p) => Math.abs(p.y - predict(p.x))));
  return { predict, training: mae(train), error: mae(test) };
}
function runTool(name, args) {
  const scenario = scenarios[args.dataset];
  const points = scenario[4].map((y, i) => ({
    x: i + 1,
    y,
    test: (i + 1) % 3 === 0,
  }));
  if (name === "compare_models") {
    return models.map((model, id) => ({
      id,
      model,
      mae: evaluate(points, id).error,
    }));
  }
  if (name === "predict") {
    const { predict } = evaluate(points, args.model);
    return { value: predict(args.x), unit: scenario[3] };
  }
  throw new Error("Bilinmeyen araç");
}

// Karar politikası, araçların nasıl çağrıldığından bağımsızdır.
function* plan(dataset, x) {
  const scores = yield { name: "compare_models", arguments: { dataset } };
  const best = scores.reduce((a, b) => (a.mae <= b.mae ? a : b));
  const result = yield {
    name: "predict",
    arguments: { dataset, model: best.id, x },
  };
  return (
    scores
      .map((s) => s.model + " · " + fmt(s.mae) + " " + result.unit)
      .join("\n") +
    "\n\nEn düşük ortalama mutlak test hatası " +
    fmt(best.mae) +
    " " +
    result.unit +
    ". " +
    best.model +
    " modeliyle tahmin " +
    fmt(result.value) +
    " " +
    result.unit +
    "."
  );
}
if (typeof module !== "undefined")
  module.exports = { runTool, plan, scenarios, models };

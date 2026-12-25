lessons.push(
  [
    "Python",
    "Python ile ortalama",
    "Bir liste (list) ölçümleri sırayla tutar. sum sayıları toplar, len kaç değer olduğunu verir. Ortalamayı bulmak için toplamı gözlem sayısına böl. Boş bir listeyi önce kontrol et.",
    "[4, 7, 10] için ortalamayı hesapla.",
    "21 / 3 = 7. Python’da / işlemi 7.0 döndürür.",
  ],
  [
    "Derin öğrenme",
    "Bir nöronun içi",
    "Yapay nöron (artificial neuron) her girdiyi kendi ağırlığıyla çarpar. Toplama sabit terimi ekler ve sonucu bir aktivasyon fonksiyonuna verir. ReLU negatif değerleri sıfırlar.",
    "Ağırlık 2, girdi 3 ve sabit -7 ise ReLU çıktısı kaç?",
    "2 × 3 − 7 = −1 olduğundan çıktı 0.",
  ],
  [
    "RAG",
    "Belgeden yanıt üret",
    "Getirme destekli üretim (retrieval-augmented generation) soruyla ilgili metin parçalarını bulur ve modele bağlam olarak verir. Önce doğru bölümün bulunup bulunmadığını, sonra yanıtın bölüme dayanıp dayanmadığını denetle.",
    "Kılavuz yalnızca hafta içi saatlerini veriyor. Pazar günü sorulursa ne dersin?",
    "Kaynakta pazar günü bilgisi yok. Güncel bir çalışma takvimi isterim.",
  ],
);
examples.push(
  [
    "Üç sınav puanını bir sepetteki üç elma gibi tek listede topla.",
    "İki günün satışları 10 ve 20 ise günlük ortalama 15’tir.",
  ],
  [
    "Bir kararda iki danışmanın sözlerine farklı önem vermek ağırlıklandırmaya benzer.",
    "Eşik altındaki sesi kesen bir kapı gibi ReLU, negatif girdiyi geçirmez.",
  ],
  [
    "Açık kitap sınavında önce ilgili sayfayı bulursun.",
    "Bir destek görevlisi iade sorusu için önce iade politikasını açar.",
  ],
);
pathOrder.splice(4, 0, 12);
pathOrder.splice(pathOrder.indexOf(9), 0, 13, 14);
const routes = [
  ["Sıfırdan Yapay Zekâ", pathOrder, "İlk tahmin modelini ve ajanını kur"],
  [
    "Yazılım Bilmeden AI Kullanımı",
    [6, 0, 7, 8, 14],
    "İstem yaz ve yanıtı denetle",
  ],
  ["Öğrenciler İçin AI", [0, 7, 8, 12, 14], "Kaynaklı bir çalışma özeti üret"],
  ["İş Hayatında AI", [7, 8, 1, 5, 14], "Notları görev listesine çevir"],
  [
    "Yazılımcılar İçin AI",
    [12, 1, 2, 3, 9, 10, 11],
    "Bir aracı istemciye bağla",
  ],
  ["Veri Bilimci Olmak", [12, 1, 2, 3, 4, 5], "Model hatasını ölç ve raporla"],
  [
    "AI Engineer Olmak",
    [12, 2, 3, 4, 13, 14, 9, 10, 11],
    "Tahminden belge destekli sisteme ilerle",
  ],
  ["AI Agent Developer Olmak", [7, 8, 14, 9, 10, 11], "Araç çağrısı tasarla"],
  ["AI ile İçerik Üretimi", [7, 8, 14, 5], "Kaynak denetimli içerik hazırla"],
  ["AI ile Otomasyon", [7, 9, 10, 11, 5], "Çok adımlı bir görevi planla"],
];
const lessonNotes = [
  [
    "Mesajdaki kelimeleri sayıp spam olasılığı üret.",
    "Etiketi girişe eklemek cevabı ele verir.",
    "P(spam | metin)",
    "score = 0.7\nprint('spam' if score > 0.5 else 'normal')",
  ],
  [
    "Bir tabloyu giriş sütunları ve sonuç sütununa ayır.",
    "Satış sonrasında belli olan bir bilgiyi önceden kullanmak veri sızıntısıdır.",
    "X → y",
    "x, y = [85, 3], 250\nprint(x, y)",
  ],
  [
    "Eğitimde görülmemiş kayıtlarla başarıyı ölç.",
    "Test sonuçlarına bakarak sürekli ayar yapmak bağımsız ölçümü bozar.",
    "Eğitim ∩ test = ∅ (kayıt kimlikleri)",
    "train, test = list(range(8)), [8, 9]\nprint(train, test)",
  ],
  [
    "Sabit terim ve eğimden tahmin hesapla.",
    "Kilometre ile metreyi karıştırma.",
    "ŷ = b + wx",
    "print(30 + 5 * 4)",
  ],
  [
    "Gerçek değerle tahmin arasındaki farkı ölç.",
    "İşaretli hatalar birbirini götürebilir.",
    "MAE = Σ |y − ŷ| / n",
    "print((abs(10-12)+abs(20-16))/2)",
  ],
  [
    "Aynı örneklerde iki yöntemi kıyasla.",
    "Farklı test kümelerinde ölçülen sayıları doğrudan kıyaslama.",
    "Kazanç = MAE₀ − MAE₁",
    "print(6-4)",
  ],
  [
    "Bir beceriye uygun değerlendirme seç.",
    "Akıcılığı doğrulukla karıştırma.",
    "Doğru iddia oranı = doğrulanan / toplam",
    "print(8/10)",
  ],
  [
    "Girdi, amaç ve biçimi açıkça tanımla.",
    "Eksik alanların nasıl işaretleneceğini unutma.",
    "Kapsam = doldurulan zorunlu alan / tüm zorunlu alan",
    "print(['Görev','Tarih','Sorumlu'])",
  ],
  [
    "Her iddiayı kaynakla karşılaştır.",
    "Kulağa makul gelen ek bilgiyi doğrulanmış sayma.",
    "Değişim = (yeni − eski) / eski",
    "print((110-100)/100)",
  ],
  [
    "Karar, iletişim ve hesaplama görevlerini ayır.",
    "Araç listesini çalıştırma sonucu sanma.",
    "İstemci → sunucu → istemci",
    "print({'method':'tools/list'})",
  ],
  [
    "Girdi tipini ve aralığını sınırla.",
    "Tek başına alan adına güvenme.",
    "1 ≤ x ≤ 12",
    "x=30\nprint(1 <= x <= 12)",
  ],
  [
    "İlk sonucun ikinci çağrıyı yönlendirmesini sağla.",
    "Başarısız bir çağrının sonucuyla devam etme.",
    "i* = argmin MAEᵢ",
    "print(min(range(3), key=[5,2,3].__getitem__))",
  ],
  [
    "Bir listeyi tek bir sayıyla özetle.",
    "Boş listenin uzunluğuna bölme.",
    "μ = Σx / n",
    "a=[4,7,10]\nprint(sum(a)/len(a) if a else None)",
  ],
  [
    "Girdi, ağırlık ve aktivasyonu sırayla uygula.",
    "Sabit terimi aktivasyondan sonra ekleme.",
    "ReLU(z) = max(0,z)",
    "print(max(0,2*3-7))",
  ],
  [
    "İlgili kaynağı seç ve iddiayı denetle.",
    "Yakın bir metnin cevap içerdiğini varsayma.",
    "İlk k sonuçta isabet = ilgili belge varsa 1",
    "print([s for s in ['iade 7 gün','kargo ücretsiz'] if 'iade' in s])",
  ],
];
const readings = [
  "https://developers.google.com/machine-learning/glossary?hl=tr",
  "https://docs.python.org/tr/3/tutorial/introduction.html",
  "https://developers.google.com/machine-learning/crash-course/neural-networks?hl=tr",
  "https://learn.microsoft.com/tr-tr/azure/search/retrieval-augmented-generation-overview",
  "https://modelcontextprotocol.io/docs/learn/architecture",
  "https://bilimgenc.tubitak.gov.tr/makale/turingden-bugune-yapay-zeka-testleri",
  "https://learn.microsoft.com/tr-tr/microsoft-copilot-studio/create-custom-prompt",
];
function reading(i) {
  return (
    extensions[i - 15]?.source ??
    readings[[0, 0, 0, 0, 0, 0, 5, 6, 6, 4, 4, 4, 1, 2, 3][i]]
  );
}
const concepts =
  `Machine Learning|Makine öğrenmesi|Örneklerden genelleme yapan yöntemler
Training|Eğitim|Model parametrelerini veriye uydurma süreci
Prediction|Tahmin|Yeni bir girdiye üretilen sonuç
Classification|Sınıflandırma|Bir girdiye kategori atama
Supervised Learning|Denetimli öğrenme|Girdi ve doğru yanıt çiftlerinden öğrenme
Feature|Özellik|Tahmin için kullanılan girdi değişkeni
Target|Hedef|Tahmin edilmek istenen değer
Dataset|Veri kümesi|Birlikte incelenen gözlemler
Sample|Örnek|Tek bir gözlem kaydı
Data Leakage|Veri sızıntısı|Tahmin anında olmayacak bilginin eğitime karışması
Test Set|Test kümesi|Son değerlendirme için ayrılmış kayıtlar
Training Set|Eğitim kümesi|Katsayıları öğrenmek için kullanılan kayıtlar
Validation Set|Doğrulama kümesi|Ayarları seçmek için ayrılan kayıtlar
Overfitting|Aşırı öğrenme|Eğitime çok iyi uyup yeni veride kötü sonuç verme
Generalization|Genelleme|Görülmemiş örneklere uyum yeteneği
Regression|Regresyon|Sayısal değer tahmini
Slope|Eğim|Girdideki birim değişimin doğrusal tahmine etkisi
Intercept|Sabit terim|Doğrunun girdi sıfırdaki değeri
Least Squares|En küçük kareler|Kareli hatalar toplamını küçültme yöntemi
Residual|Artık|Gözlenen değerden tahmin çıkarılınca kalan fark
MAE|Ortalama mutlak hata|Mutlak farkların aritmetik ortalaması
MSE|Ortalama kare hata|Hataların karelerinin ortalaması
RMSE|Kök ortalama kare hata|Ortalama kare hatanın karekökü
Loss|Kayıp|Tahmin hatasının eğitimde kullanılan sayısal bedeli
Outlier|Aykırı değer|Diğer gözlemlerden çok uzak ölçüm
Baseline|Referans yöntem|İyileşmeyi ölçmek için başlangıç yaklaşımı
Metric|Ölçüt|Başarıyı sayısal olarak ifade eden kural
Accuracy|Doğruluk|Doğru sınıflanan örneklerin tümüne oranı
Precision|Kesinlik|Pozitif tahminlerin gerçekten pozitif olan kısmı
Recall|Duyarlılık|Gerçek pozitiflerin bulunabilen kısmı
Turing Test|Turing testi|Yazışma üzerinden makineyi insandan ayırt etme deneyi
Artificial Intelligence|Yapay zekâ|Algılama veya karar gibi yetileri bilgisayarla gerçekleştiren alan
Benchmark|Kıyaslama testi|Ortak görevlerle sistem karşılaştırma düzeni
Evaluation|Değerlendirme|Başarının seçilen ölçütlerle sınanması
Human Evaluation|İnsan değerlendirmesi|Yanıtları insanların belirli ölçütlerle puanlaması
Prompt|İstem|Modele verilen görev ve içerik
Context|Bağlam|Yanıtı şekillendiren ek bilgi
Few Shot|Az örnekli istem|Görevi birkaç örnekle gösterme
Zero Shot|Örneksiz istem|Görevi örnek vermeden tarif etme
Structured Output|Yapılandırılmış çıktı|Tanımlı alanlara uyan yanıt
Hallucination|Halüsinasyon|Dayanağı olmayan bilginin gerçek gibi üretilmesi
Grounding|Kaynağa dayandırma|Yanıtı doğrulanabilir bilgiye bağlama
Citation|Atıf|Bilginin geldiği yere işaret
Fact Checking|Doğruluk kontrolü|İddiaları bağımsız kanıtlarla sınama
Bias|Yanlılık|Sonuçların belirli yönde sistematik sapması
Agent|Ajan|Hedefe göre adım seçip eyleme geçen sistem
MCP|Model bağlam protokolü|Uygulamaları araçlara ve veri kaynaklarına bağlayan standart
Client|İstemci|Sunucu bağlantısını yöneten bileşen
Server|Sunucu|İstemciye araç ve veri sunan bileşen
Tool|Araç|Belirli girdilerle çağrılabilen işlev
Schema|Şema|Verinin yapısını tanımlayan kurallar
Parameter|Parametre|İşlev tanımındaki girdi alanı
Argument|Argüman|Çağrı sırasında verilen somut değer
Validation|Doğrulama|Değerin kurallara uyduğunu sınama
JSON|JSON veri biçimi|Nesne ve dizileri metinle temsil eden biçim
Tool Calling|Araç çağırma|Bir işlevi adı ve girdileriyle çalıştırma
Planning|Planlama|Hedefi uygulanabilir adımlara bölme
Memory|Bellek|Önceki adımlardan kalan bilgiyi tutma
Agent Loop|Ajan döngüsü|Gözlem, karar ve eylemin yinelenmesi
Stop Condition|Durma koşulu|Döngünün biteceğini belirleyen ölçüt
List|Liste|Sıralı ve değiştirilebilir değer dizisi
Integer|Tam sayı|Kesirli kısmı olmayan sayı türü
Float|Kayan noktalı sayı|Gerçek sayıları sonlu hassasiyetle temsil eden tür
Function|Fonksiyon|Çağrılabilen kod birimi
Dictionary|Sözlük|Anahtar ve değer çiftleri koleksiyonu
Neuron|Nöron|Ağırlıklı girdileri dönüştüren hesap birimi
Weight|Ağırlık|Girdinin katkısını belirleyen katsayı
Activation|Aktivasyon|Nöron toplamını çıktıya dönüştüren işlev
ReLU|Doğrultulmuş doğrusal birim|Negatifi sıfıra çevirip pozitifi koruyan işlev
Layer|Katman|Aynı aşamadaki işlem birimleri grubu
RAG|Getirme destekli üretim|Belge aramasıyla desteklenen yanıt üretimi
Embedding|Gömme|Bir içeriğin sayısal vektör temsili
Retrieval|Getirme|Sorguyla ilgili kayıtları bulma
Chunking|Parçalama|Uzun belgeleri küçük bölümlere ayırma
Reranking|Yeniden sıralama|Bulunan belgeleri ikinci bir ölçütle sıralama`
    .split("\n")
    .map((row) => row.split("|"));

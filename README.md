# Learning AI

Learning AI, yapay zekânın nasıl ortaya çıktığını anlamak, onu günlük işlerde bilinçli kullanmak ve kendi modellerimizi oluşturabilmek için hazırlanmış ücretsiz bir Türkçe çalışma alanıdır.

[Öğrenmeye başla](https://navycoder70.github.io/learning-ai/)

## Uygulayarak öğren

- [Algoritma çöz](https://navycoder70.github.io/learning-ai/#algoritma) · 12 soruda çıktıyı tahmin et, JavaScript fonksiyonunun gövdesini yaz ve 61 örnekte kontrol et. İlk girdide ara değerleri görmek için `izle(deger)` çağır. Kod, çalıştır düğmesine bastığında izole bir iframe içindeki süre sınırlı Worker'da çalışır.
- [Dil modeli eğit](https://navycoder70.github.io/learning-ai/#dil-modeli) · Kendi cümlelerinle küçük bir Transformer eğit. Eğitim ve doğrulama kaybını karşılaştır, sıcaklığı değiştir ve modeli JSON olarak indir. Eğitim motoru [Minik Transformer](https://github.com/navycoder70/minik-transformer) projesinden gelir. Bu küçük model, sonraki sözcüğü tahmin etmeyi öğretir.
- [Ajan oluştur](https://navycoder70.github.io/learning-ai/#ajan-kur) · Kural tabanlı bir stok ajanını üç durumda dene. Okuma, sevkiyat ve bildirim izinlerini seç. Onay ve ret kararlarının etkisini incele.

İlerleme ve kod taslakları bu tarayıcıda kalır. Eğitim için API anahtarı gerekmez. Modeli saklamak için sayfadan ayrılmadan önce indir.

Yerel tarayıcı testi için Node.js, Playwright Core ve Edge gerekir. `npm install --no-save playwright-core` ardından `node verify-practice.cjs` çalıştır. Test kendi geçici HTTP sunucusunu açar. Başka bir Chromium kanalı için BROWSER ortam değişkenini ayarla.

## Platformu dene

- [Öğrenme panelinde](https://navycoder70.github.io/learning-ai/#panel) hedefini seç, on rotadan birine başla. [30 günlük program](https://navycoder70.github.io/learning-ai/#gunluk) her gün ders, uygulama ve kısa test sunar.
- [Akademide](https://navycoder70.github.io/learning-ai/#dersler) 40 kısa ders, [sözlükte](https://navycoder70.github.io/learning-ai/#sozluk) 200 Türkçe açıklama bulunur. Ctrl+K ile ders ve terim ara.
- [Algoritma deneylerinde](https://navycoder70.github.io/learning-ai/#lab) eğim, komşuluk, kümeleme, sinir ağları ve metin işlemeyi incele. Gömme, dikkat ve belge arama deneyleri öğretim için basitleştirilmiştir.
- [Prompt atölyesinde](https://navycoder70.github.io/learning-ai/#prompt) 17 kategorideki 102 örneği düzenle. Alan denetimi kurallara dayanır.
- [Python atölyesinde](https://navycoder70.github.io/learning-ai/#python) kodu tarayıcıda çalıştır. [20 mini projede](https://navycoder70.github.io/learning-ai/#projeler) örnek veriden başlayıp kendi girdini dene.

## Mimari ve veri

Arayüz HTML, CSS ve JavaScript ile çalışır. Hash bağlantıları GitHub Pages alt dizininde doğrudan açılır. Yerel Inter yazı tipi ve Lucide simgelerinin lisansları assets klasöründedir. Python çalıştırıldığında bir Web Worker, jsDelivr üzerinden Pyodide ve gereken paketleri yükler. Çalıştırma birimi durdurulabilir. Çıktı denetimi beklenen metni karşılaştırır.

İlerleme, biten görevler ve kişisel istemler localStorage içinde, istem taslağı IndexedDB içinde tutulur. Panelden alınan sürüm 2 JSON dosyası ders notlarını da içerir. Taslak ve açık laboratuvarın geçici verileri tarayıcıda kalır. Bir yedek yüklemek mevcut ilerlemeyi değiştirir.

[Geliştirme planı](ROADMAP.md) · [Test ve kapsam kaydı](PROGRESS.md)

## Burada ne yapabilirsin?

- **Kökenini keşfet.** Turing’in sorusundan başlayıp bir makinenin becerilerini nasıl ölçebileceğini tartış.
- **Bir modele görev ver.** Toplantı notundan görev listesi çıkaracak bir istem yaz, modelin yanıtını kaynak metinle karşılaştır.
- **İlk modelini eğit.** Kurye yolculuklarının sürelerini değiştirerek tarayıcıda doğrusal regresyon uygula. Yeni bir mesafe için tahmin üret ve eğitim hatasını incele.
- **Çalışmanı takip et.** 40 derste kendi çözümünü yaz, örnek yanıtı aç ve tamamladığın dersleri işaretle. İlerleme ve defter aynı tarayıcıda, cihazında saklanır. Tarayıcı verilerini silersen bu kayıtlar da silinir.

## Model seçme görevleri

[Sekiz görevden ilkini aç](https://navycoder70.github.io/learning-ai/#gorev)

Her görevde sekiz eğitim noktası üzerinde üç eğriyi dene. Kararını verdiğinde dört gizli test noktası açılır. Ajan, bu noktaların gerçek sonuçlarını kullanarak ortalama mutlak hataya göre modelleri sıralar. Seçimlerin bu tarayıcıda saklanır. Sekiz görevi bitirdikten sonra yeni bir tur başlatabilirsin.

## MCP ile model seçen ajan

[Adımları tarayıcıda izle](https://navycoder70.github.io/learning-ai/#mcp)

Tarayıcı demosu, hazır verilerle araç çağrılarını simüle eder. Yerel örnek ise resmî MCP JavaScript SDK’sı ile ayrı istemci ve sunucu süreçlerini standart giriş ve çıkış üzerinden bağlar. İkisi de aynı [hesaplama ve karar kodunu](engine.js) kullanır. Karar kuralı en düşük ortalama mutlak test hatasını seçer. Dil modeli veya API anahtarı gerekmez.

Node.js 20 veya üzeriyle depo kökünden çalıştır.

~~~sh
cd mcp
npm ci
npm start
npm start -- 0 4
~~~

[İstemci](mcp/agent.js) önce araçları listeler. [Sunucu](mcp/server.js) girdileri Zod ile doğrular. İlk araç olan `compare_models` üç hata değeri döndürür. Ajan kazanan modelin kimliğini `predict` aracına gönderir. İlk komut bulut sunucusu örneğinde saniyede 10 bin istek için 113,14 ms tahmin üretir. Son komut 4 km kurye yolculuğunu dener.

Veri seti numaraları 0’dan 7’ye kadar sırasıyla kurye, kahve, bulut sunucusu, bisiklet, video, kargo, sensör ve bilet satışıdır. İkinci parametre 1 ile 12 arasındaki giriş değeridir.

Kendi MCP istemcine bağlamak için komut olarak `node`, tek argüman olarak `mcp/server.js` dosyasının mutlak yolunu kullan. [Resmî sunucu kılavuzu](https://modelcontextprotocol.io/docs/develop/build-server) · [İstemci kılavuzu](https://modelcontextprotocol.io/docs/develop/build-client)

### İsteğe bağlı yerel dil modeli

Araç çağırmayı destekleyen bir modelin ve çalışan bir Ollama sunucun varsa aynı deneyi doğal dilde açıklama üreten ajanla çalıştırabilirsin. Aşağıdaki örnekte mcp klasöründeyken qwen3 yerine kendi kurulu modelinin adını kullan.

~~~sh
ollama list
npm run llm -- qwen3 2 10
~~~

[Ollama bağlantısı](mcp/ollama.js) yerel 11434 portuna MCP araç şemalarını gönderir. Ajan her adımda tek çağrı kabul eder. Veri seti, giriş değeri, araç sırası ve seçilen model doğrulanır. Görev en fazla beş model yanıtı sürer. Sayısal değerleri terminaldeki araç sonuçlarından kontrol edebilirsin. [Ollama araç çağırma kılavuzu](https://docs.ollama.com/capabilities/tool-calling)

## Model atölyesi

[Canlı deneyi aç](https://navycoder70.github.io/learning-ai/#atolye)

![Model atölyesinde sunucu trafiği ve gecikme arasındaki ilişkinin grafiği](atolye.png)

Sekiz düzenlenebilir örnek veri setinde sabit ortalama, doğrusal regresyon ve ikinci derece regresyonu karşılaştır. Grafik, seçtiğin modelin tahminlerini eğitim ve test noktalarıyla birlikte gösterir. Her değişiklikte model tarayıcıda yeniden eğitilir. Verileri ve hata tablosunu Markdown raporu olarak indirebilirsin.

### Tekrarlanabilir deney

1. Bulut sunucusu örneğini seç. Trafiği 10 bin istek/sn düzeyine getir.
2. Doğrusal model ile ikinci derece modelin test hatalarını karşılaştır. Eğri, yüksek trafik altında artan gecikmeyi nasıl izliyor?
3. Verileri düzenleyip 12. gözlemi değiştir. Bu satır test kümesinde olduğu için tahmin eğrisi aynı kalırken test hatası değişir.
4. Raporu indir ve ilk sonuçlarla karşılaştır.

Her senaryoda 12 sentetik gözlemin 8'i eğitim, 4'ü test için kullanılır. Regresyon katsayıları en küçük kareler yöntemiyle hesaplanır. Tabloda ortalama mutlak hata gösterilir. Test kümesi ders boyunca tekrar kullanıldığı için gerçek bir uygulamada son değerlendirme için ayrıca bağımsız veri ayrılmalıdır.

## Yerel çalıştırma

Depoyu indir ve `index.html` dosyasını güncel bir tarayıcıda aç. Yerel dosyalarla dersler ve model atölyesi çevrimdışı çalışır. Python çalıştırma internet bağlantısı gerektirir. Dış kaynakları okumak için internet bağlantısı gerekir. Proje HTML, CSS ve JavaScript ile hazırlanmıştır. Model eğitimi tarayıcıda gerçekleşir.

## Türkçe okumalar

- [TÜBİTAK Bilim Genç — Turing’den Bugüne Yapay Zekâ Testleri](https://bilimgenc.tubitak.gov.tr/makale/turingden-bugune-yapay-zeka-testleri)
- [Microsoft Learn — İstem oluşturma](https://learn.microsoft.com/tr-tr/microsoft-copilot-studio/create-custom-prompt)
- [Google for Developers — Doğrusal regresyon](https://developers.google.com/machine-learning/crash-course/linear-regression?hl=tr)

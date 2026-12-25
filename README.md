# Learning AI

Learning AI, yapay zekânın nasıl ortaya çıktığını anlamak, onu günlük işlerde bilinçli kullanmak ve kendi modellerimizi oluşturabilmek için hazırlanmış ücretsiz bir Türkçe çalışma alanıdır.

[Öğrenmeye başla](https://navycoder70.github.io/learning-ai/)

## Burada ne yapabilirsin?

- **Kökenini keşfet.** Turing’in sorusundan başlayıp bir makinenin becerilerini nasıl ölçebileceğini tartış.
- **Bir modele görev ver.** Toplantı notundan görev listesi çıkaracak bir istem yaz, modelin yanıtını kaynak metinle karşılaştır.
- **İlk modelini eğit.** Kurye yolculuklarının sürelerini değiştirerek tarayıcıda doğrusal regresyon uygula. Yeni bir mesafe için tahmin üret ve eğitim hatasını incele.
- **Çalışmanı takip et.** Dokuz derste kendi çözümünü yaz, örnek yanıtı aç ve tamamladığın dersleri işaretle. İlerleme ve defter aynı tarayıcıda, cihazında saklanır. Tarayıcı verilerini silersen bu kayıtlar da silinir.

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

Depoyu indir ve `index.html` dosyasını güncel bir tarayıcıda aç. Dersler ve model atölyesi çevrimdışı çalışır. Dış kaynakları okumak için internet bağlantısı gerekir. Proje HTML, CSS ve JavaScript ile hazırlanmıştır. Model eğitimi tarayıcıda gerçekleşir.

## Türkçe okumalar

- [TÜBİTAK Bilim Genç — Turing’den Bugüne Yapay Zekâ Testleri](https://bilimgenc.tubitak.gov.tr/makale/turingden-bugune-yapay-zeka-testleri)
- [Microsoft Learn — İstem oluşturma](https://learn.microsoft.com/tr-tr/microsoft-copilot-studio/create-custom-prompt)
- [Google for Developers — Doğrusal regresyon](https://developers.google.com/machine-learning/crash-course/linear-regression?hl=tr)


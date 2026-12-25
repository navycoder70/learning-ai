# Learning AI · 25 Aralık 2026

## Faz 1 · Arayüz ve ilerleme

- [x] Koyu ve açık tema, Inter, Lucide, mobil menü, Ctrl+K, profil, etkileşimli sinir ağı
- [x] Hash bağlantıları, önceki ders kimlikleri ve learning-ai-v1 anahtarında sürüm 2 şeması
- [x] JSON yedeği, IndexedDB istem taslağı ve içerik dosyalarının ayrılması

## Faz 2 · Akademi

- [x] 40 kısa ders, 10 rota, meslek önerileri, defter, sonraki ders ve 5 soruluk mini testler
- [x] Terim ve kategori araması, 200 Türkçe tanım, ilgili ders ve favoriler
- [x] 11 araç için kullanım örneği ve resmî bağlantı
- [ ] Dört anlatım seçeneğini her konuya özel uzun anlatıma genişlet. Şu an örnek, açıklama, kod ve formül veya kavram özeti gösteriliyor.
- [ ] Her terime bağımsız ayrıntılı makale ve örnek ekle. Mevcut ayrıntı ve kaynak bağlantıları ders bazında ortak.

## Faz 3 · Uygulama

- [x] Mevcut regresyon atölyesi, MCP ve sekiz görev korundu. On bir ek deney, 102 istem, Web Worker içinde Pyodide, çıktı karşılaştırması ve durdurma eklendi.
- [x] Metne özel BPE birleşimleri, örnek koordinatlarla gömme, sabit ağırlıklarla dikkat ve sözcük eşleştirmeli belge araması
- [x] Transformer deneyinde tek metnin belirteç, gömme, dikkat, olasılık ve çıktı aşamaları.
- [x] MCP adımlarında etkin bileşeni vurgulayan istemci ve sunucu diyagramı.

## Faz 4 · Pratik ve takip

- [x] Sekiz seviye, dokuz rozet, 91 günlük takvim, 30 günlük çalışma planı ve tekil XP kayıtları
- [x] Seviye testi, konu testleri, deneme, karışık sınav, günlük beş soru ve yanlışlara dönüş
- [x] 20 sentetik mini proje ve Python çözümleri
- [ ] İleri proje alıştırmalarını bağımsız uygulamalara genişlet. PDF ve Excel alıştırmaları çıkarılmış veriyle başlıyor. .NET, Angular, çoklu ajan, yerel belge asistanı ve n8n örnekleri temel bileşenleri gösteriyor.

## Faz 5 · İçerik ve kalite

- [x] Sayfa başlıkları, açıklama, sitemap, robots, gecikmeli sözlük, istem ve Python yükleme
- [x] 1440, 768 ve 320 piksel Edge taraması. Eski not, XP tekrarı, dışa aktarma ve geri yükleme, bölüm yenileme, menü, arama ve kod durdurma kontrolleri.
- [x] 40 ders kodu ve 20 proje örneği Pyodide içinde çalıştırıldı. Sekiz senaryonun model seçimi, softmax, BPE ve 113,14 ms MCP örneği doğrulandı.
- [x] axe otomatik taraması açık temada 22 bölümde, koyu temada 11 ana bölümde uygulandı. Takvim etiketleri düzeltildi.
- [ ] Ekran okuyucu ile manuel WCAG 2.2 AA denetimi ve her içerik için ayrı kaynak incelemesi
- [ ] Tam çevrimdışı PWA. Pyodide ve ek paketlerin boyutu ile güncelleme maliyeti nedeniyle bu sürümde ağdan isteğe bağlı yükleme seçildi.

Statik arayüz için paket derlemesi gerekmiyor. Yerel ajan örneği mcp dizininde npm ci ve npm start ile çalışır. Ollama isteğe bağlıdır.

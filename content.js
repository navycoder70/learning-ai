const lessons = [
  [
    "Temeller",
    "Örneklerden öğrenmek",
    "Bir model geçmiş örneklerdeki düzenleri kullanarak yeni girdiler için tahmin üretir. Bir spam filtresi, daha önce etiketlenmiş iletilerdeki sözcüklerden yararlanabilir.",
    "Bir spam filtresinin girdisi ve tahmin ettiği çıktı nedir?",
    "Girdi e-postanın metni, çıktı ise iletinin spam olma tahminidir.",
  ],
  [
    "Veri",
    "Özellik ve hedef",
    "Bir evin fiyatını tahmin ederken alan ve oda sayısı özelliklerdir. Geçmiş satış fiyatı eğitim sırasında modele gösterilen hedeftir.",
    "Bisiklet kiralama talebini tahmin etmek için iki özellik ve bir hedef seç.",
    "Hava sıcaklığı ve haftanın günü özellik, o gün kiralanan bisiklet sayısı hedef olabilir.",
  ],
  [
    "Öğrenme",
    "Eğitim ve test",
    "Bir öğrenci aynı soruları ezberleyebilir. Model de eğitim örneklerine fazla uyum sağlayabilir. Ayırdığın test verisi, yeni örneklerdeki başarıyı ölçmeni sağlar.",
    "Gelecek ayın satışını tahmin ederken son ayı hangi gruba ayırırsın?",
    "Son ayı test için ayırır, modeli önceki aylarda eğitirim. Böylece geleceği tahmin etme koşullarını taklit ederim.",
  ],
  [
    "Tahmin",
    "Doğrusal model",
    "Bir tahmin kuralı sabit bir değerle başlayıp her birim için aynı miktarı ekleyebilir. Örneğin teslimat ücreti 30 TL başlangıç ve kilometre başına 5 TL olarak modellenebilir.",
    "Bu modele göre 4 kilometrelik teslimat kaç TL tutar?",
    "30 + 4 × 5 = 50 TL.",
  ],
  [
    "Değerlendirme",
    "Tahmin hatası",
    "Mutlak hata, tahmin ile gerçek değer arasındaki farkın büyüklüğüdür. Hataların ortalaması modelin tipik sapmasını hedefin biriminde özetler.",
    "Gerçek süreler 10 ve 20 dakika, tahminler 12 ve 16 dakika. Ortalama mutlak hata kaçtır?",
    "Hatalar 2 ve 4 dakikadır. Ortalamaları 3 dakikadır.",
  ],
  [
    "Uygulama",
    "İlk model raporum",
    "Bir deneyi paylaşırken soruyu, veriyi, karşılaştırma yöntemini ve sonucu birlikte yaz. Basit bir başlangıç tahmini daha karmaşık bir modelin katkısını ölçmene yardım eder.",
    "Bir yolculuk süresi modeli ortalama 4 dakika, sabit tahmin ise 6 dakika hata yaptı. Tek cümlelik sonuç yaz.",
    "Aynı test yolculuklarında model, sabit tahmine göre ortalama mutlak hatayı 2 dakika azalttı.",
  ],
];
lessons.push(
  [
    "Tarihçe",
    "Bir makineyi nasıl sınarız?",
    "1950’de Alan Turing, yazışma yoluyla bir makinenin yanıtlarının insan yanıtlarından ayırt edilip edilemeyeceğini sordu. Bu deney, makine zekâsını gözlenebilir bir görev üzerinden tartışmaya açtı. Bugün bir sistemi değerlendirirken önce hangi beceriyi ölçeceğimizi seçeriz.",
    "Bir sohbet sistemi için akıcı yazma ve doğru bilgi verme becerilerini nasıl ayrı ayrı ölçersin?",
    "Okuyuculara yanıtın anlaşılırlığını puanlatırım. Ardından yanıttaki iddiaları bir başvuru metniyle tek tek karşılaştırırım.",
  ],
  [
    "Kullanım",
    "İlk istemini tasarla",
    "Bir dil modeline görev verirken elindeki malzemeyi, beklediğin çıktıyı ve başarı ölçütünü belirt. Örneğin bir toplantı notundan görev listesi çıkarırken her görevin yanına notta geçen sorumluyu yazmasını iste.",
    "“Pazartesi Ece taslağı paylaşacak. Test günü henüz belli değil.” Bu not için bir istem yaz.",
    "Verilen nottan görev, sorumlu ve tarih sütunları olan bir tablo çıkar. Metinde bulunmayan alanlara “belirtilmedi” yaz. Her satır için dayandığın ifadeyi alıntıla.",
  ],
  [
    "Kullanım",
    "Yanıtı kanıtla denetle",
    "Bir model, bir metni özetlerken eksik bir bilgiyi makul görünen bir ayrıntıyla doldurabilir. Özetteki kişi, sayı ve tarihleri kaynak metindeki ifadelerle eşleştir.",
    "Önceki dersteki toplantı notunu özetleyen bir araç “Test salı günü” dedi. Bunu rapora nasıl geçirirsin?",
    "Notta test gününün henüz belli olmadığı yazıyor. Rapora “Test tarihi belirtilmedi” yazar ve kesin tarih için ekipten doğrulama isterim.",
  ],
);
const examples = [
  [
    "Bir müzik uygulaması, daha önce sonuna kadar dinlediğin şarkılardan hangilerini sevebileceğini tahmin eder.",
    "Bir kamera, üzerinde kusur işaretlenmiş ürün fotoğraflarından çizikleri tanımayı öğrenir.",
  ],
  [
    "Bir kafenin günlük süt tüketimini tahmin ederken hava sıcaklığı ve haftanın günü özellik, kullanılan litre hedeftir.",
    "Bir mesajı sınıflandırırken metin girdi, “şikâyet” veya “öneri” etiketi hedeftir.",
  ],
  [
    "Aynı fotoğrafın kırpılmış sürümü testteyse model tanıdığı bir görüntüyle karşılaşır. İki sürümü aynı grupta tut.",
    "Ocak ve şubat siparişleriyle eğitilen modeli martta dene. Nisan verisini son değerlendirmeye ayır.",
  ],
  [
    "Saatlik 80 TL ve açılış ücreti 20 TL olan bir stüdyoda iki saat 180 TL tutar.",
    "Depoda 100 litre su varsa ve dakikada 4 litre akıyorsa 10 dakika sonra 60 litre kalır. Bu kuralı depo boşalana kadar kullanabilirsin.",
  ],
  [
    "Gerçek satış 80, tahmin 95 ise mutlak hata 15 üründür. Tahmin 65 olduğunda da hata 15 olur.",
    "Bir tahmin 5 dakika erken, diğeri 5 dakika geç geldi. İşaretli farkların ortalaması sıfır olsa da ortalama mutlak hata 5 dakikadır.",
  ],
  [
    "“Dört test gününde günlük satış hatası 12 üründen 9 ürüne düştü. Bayram günleri henüz denenmedi.” Bu rapor ölçümü ve sınırını birlikte verir.",
    "“Yeni model eğitimde 2, testte 11 dakika hata yaptı. Sabit tahmin testte 8 dakika hata verdi.” Bu deneyde basit yöntemi seçmek makul.",
  ],
  [
    "Bir insan gibi selam veren bir botu sınamak için beklenmedik bir takip sorusu sor. Yanıt önceki konuşmayla tutarlı mı?",
    "Bir çeviri modelinin akıcılığını ve sayıların korunmasını ayrı değerlendir. “15 kutu” ifadesi “50 kutu” olmuşsa akıcı bir cümle bile hatalıdır.",
  ],
  [
    "“Bu Python fonksiyonu için boş liste, tek eleman ve tekrarlı değer içeren üç test yaz. Beklenen sonuçları açıkla.”",
    "“Bu iş ilanındaki becerileri zorunlu ve tercih edilen olarak ayır. Her beceri için ilandan kısa bir kanıt ekle.”",
  ],
  [
    "Bir özet bütçenin yüzde 20 arttığını söylüyor. Tutar 100’den 110’a çıktıysa gerçek artış yüzde 10’dur.",
    "Bir araç toplantıyı kesinleşmiş gösterdi. E-postada “perşembe uygun mu?” yazıyorsa tarihi öneri olarak kaydet.",
  ],
];
lessons.push(
  [
    "MCP",
    "Ajan, istemci ve sunucu",
    "Ajan hangi adımı atacağına karar verir. İstemci MCP mesajlarını iletir. Sunucu belirli bir işi yapan araçları sunar. Örneğin bir rapor ajanı hesaplama işini sunucudaki bir araca bırakabilir.",
    "En düşük hatalı modeli seçen ve bu modelle tahmin alan bir sistemde seçim kimin görevi?",
    "Sunucu hataları hesaplar. Ajan sonuçları karşılaştırır. İstemci seçilen modelin kimliğini sunucuya taşır.",
  ],
  [
    "MCP",
    "Araç şeması tasarla",
    "Bir aracın adı, açıklaması ve kabul ettiği girdiler ajanın onu doğru çağırmasına yardım eder. Sunucu değerleri çalıştırmadan önce şemaya göre denetler.",
    "Ajan predict aracına x için 30 gönderiyor. Atölye 1–12 arasını destekliyorsa ne yapmalı?",
    "Sunucu çağrıyı reddeder. Ajan desteklenen aralığı bildirir ve yeni bir değer ister.",
  ],
  [
    "MCP",
    "Sonuca göre hareket et",
    "İlk çağrının çıktısı ikinci çağrının girdisini belirleyebilir. Önce compare_models ile hataları al. En düşük hataya ait model kimliğini predict çağrısına ekle.",
    "Sabit model 5, doğrusal 2, ikinci derece 3 birim hata yaptı. Hangi model kimliğini gönderirsin?",
    "Doğrusal modelin hatası en düşük. Bu örnekte kimliği 1 olduğu için model alanına 1 gönderirim.",
  ],
);
examples.push(
  [
    "Bir takvim ajanı uygun saati seçer, istemci boş saatleri sorar, sunucu takvimden okur.",
    "Bir kütüphane ajanı kitap adına göre arama yapar, sonra bulduğu kayıt numarasıyla stok sorar.",
  ],
  [
    "Kitap arama aracında başlık bir metin, sonuç sayısı pozitif bir tam sayı olabilir.",
    "Birim çevirme aracında kaynak birim yalnızca metre veya kilometre olabilir.",
  ],
  [
    "Arama sonucu boşsa ayrıntı çağrısını atla ve kullanıcıdan başka bir başlık iste.",
    "İki model eşit hata verirse listedeki ilk modeli seçerek aynı deneyin tekrarlanmasını sağla.",
  ],
);
const pathOrder = [6, 0, 7, 8, 1, 2, 3, 4, 5, 9, 10, 11];

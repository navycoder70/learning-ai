const promptBank =
  `Yazılım geliştirme|Boş dizide çöken arama işlevini düzelt|Önbellek tutarsızlığı için tekrar adımları yaz|Ödeme akışının sınır durumlarını listele|Birleştirme isteğini okunabilirlik açısından incele|Sürüm notlarını kullanıcı diline çevir|Yavaş bir servisin ölçüm planını çıkar
SQL|Her ayın en çok satan ürününü bul|Siparişi olmayan müşterileri listele|Tekrarlı e-posta kayıtlarını say|Stok hareketlerinin birikimli toplamını hesapla|İki tablo birleşince çoğalan satırları açıkla|Boş fiyatların ortalamaya etkisini göster
C#|Sipariş için değişmez bir record tanımla|İptal edilebilir dosya okuma metodu yaz|LINQ ile ürünleri kategoriye göre grupla|Null değerli alanları doğrula|Sepet indirimini xUnit ile sına|Bir servisi bağımlılık enjeksiyonuna uyarla
Angular|Arama kutusuna gecikmeli filtre ekle|Form hatalarını Türkçe göster|Bir bileşenin girdilerini tiplendir|Yüklenme ve hata durumlarını ayır|Klavye ile gezilen bir sekme menüsü tasarla|HTTP isteğini sahte veriyle test et
Python|Liste içindeki eksikleri say|CSV satırlarını tarihe göre sırala|İki sözlüğün farklarını göster|Hava ölçümlerinin medyanını hesapla|Dosya adlarını uzantıya göre grupla|Bir fonksiyon için pytest örnekleri yaz
Excel|Aylık giderlere koşullu biçimlendirme öner|Tekrar eden ürün kodlarını bul|Bölge satışlarını özet tabloda göster|Hafta sonlarını dışlayan formül yaz|Boş hücrelerle sıfırları ayır|İki fiyat listesini eşleştir
Veri analizi|İade oranı artışını kategorilere ayır|Mağazaların eksik veri oranını bul|İki tahminin MAE değerini kıyasla|Kampanya öncesi ve sonrası trafiği yorumla|Bir grafikte yanıltıcı ölçeği tespit et|Anket sonuçlarında örnekleme yanlılığını sorgula
Eğitim|Kesirleri mutfak örneğiyle anlat|Fotosentez için deney tasarla|Bir paragraftan okuduğunu anlama testi üret|Türev konusuna görsel benzetme kur|Kelime tekrar takvimi hazırla|Yanlış çözüme ipucu ver
İş hayatı|Toplantı notlarını görevlere ayır|Yeni çalışanın ilk haftasını planla|Proje risklerini önceliklendir|Haftalık durum raporunu kısalt|Bir sürecin darboğazlarını bul|Ekip içi geri bildirimi somutlaştır
E-posta|Geciken teslimatı müşteriye açıkla|İş görüşmesi için teşekkür yaz|Teklifin kapsamını netleştir|Toplantı saatini değiştirmeyi iste|Destek talebini özetle|Yeni özelliği ekip arkadaşlarına duyur
Sosyal medya|Proje lansmanı için kısa paylaşım yaz|Bir makaleyi beş gönderiye böl|Soru cevap yayınına davet hazırla|Atölye fotoğrafına erişilebilir açıklama yaz|Takipçi yorumlarını temalara ayır|Ürün demosuna giriş cümlesi öner
Görsel üretimi|Kütüphane için izometrik sahne tarif et|Bir fincanı sabah ışığında betimle|Bisikletli şehir afişi için kompozisyon kur|Bir bitkinin gelişimini dört karede anlat|Karanlık mod için renk uyumu öner|Yeni ürünün ambalajını stüdyo ortamında tasvir et
Video üretimi|Yirmi saniyelik ürün demosu için çekim planı yaz|Bir deneyi üç sahneye böl|Podcast kesitine altyazı metni hazırla|Kamera hareketlerini sahneye göre seç|Bir tanıtım için kapanış karesi tasarla|Sessiz bir ders videosu için görsel akış kur
Araştırma|İki makalenin varsayımlarını kıyasla|Araştırma sorusunu daralt|Bir iddiayı destekleyen pasajları bul|Görüşme sorularındaki yönlendirmeyi azalt|Kaynakları kanıt türüne göre sınıflandır|Karşıt görüşün en güçlü gerekçesini çıkar
Kariyer|CV maddelerini ölçülebilir hale getir|Remote iş ilanındaki zorunlu becerileri ayır|GitHub projesi için İngilizce özet yaz|Teknik görüşme için takip soruları üret|Portföy projelerindeki ortak güçlü yönleri bul|Deneyimlerimi STAR biçiminde düzenle
E-ticaret|Ürün açıklamasını sadeleştir|Sepeti terk etme sebeplerini grupla|Kargo seçeneklerini karşılaştır|Ürün yorumlarından boyut sorunlarını çıkar|Kategori sayfası başlıkları öner|İade adımlarını müşteriye açıkla
Günlük yaşam|Evdeki malzemelerle menü oluştur|Bir haftalık okuma planı yap|Küçük çalışma masasını düzenle|Şehir gezisini yürüme mesafesine göre sırala|Taşınma kutularını etiketle|Haftalık ev işlerini dengeli paylaştır`
    .split("\n")
    .flatMap((row) => {
      const [category, ...tasks] = row.split("|");
      return tasks.map((task, i) => ({
        category,
        task,
        text:
          task +
          ". " +
          [
            "Önce eksik bilgileri sor. Ardından üç adım ve bir kontrol ölçütü ver.",
            "İki alternatif sun. Her birinin avantajını ve riskini bir tabloda karşılaştır.",
            "Somut bir örnek kullan. Varsayımlarını ayrı bir listede göster.",
            "İlk taslağı hazırla, sonra en zayıf noktasını bulup düzelt.",
            "Hedef kitle yeni başlayanlar. 120 kelimeyi aşmadan terimleri açıkla.",
            "Girdiyi, izlediğin yöntemi ve beklenen sonucu ayrı başlıklarda yaz.",
          ][i],
      }));
    });
state.personal ??= [];
const fields = [
  "Rol",
  "Amaç",
  "Bağlam",
  "Kısıtlamalar",
  "Çıktı formatı",
  "Örnekler",
].map((name) => {
  const label = node("label", name, el("editorFields"));
  const field = node("textarea", "", label);
  field.rows = 2;
  field.oninput = compose;
  return { name, field };
});
function compose() {
  const filled = fields.filter((f) => f.field.value.trim());
  el("combined").textContent = filled
    .map((f) => f.name + " — " + f.field.value.trim())
    .join("\n");
  const missing = fields.filter((f) => !filled.includes(f)).map((f) => f.name);
  el("quality").textContent =
    "Kural tabanlı alan kontrolü · " +
    filled.length +
    "/6. " +
    (missing.length
      ? "Eklemeyi dene · " + missing.join(", ")
      : "Tüm alanlar dolu. Örneğin istenen biçimle uyumunu kontrol et.");
}
function library() {
  const results = el("promptRows");
  results.replaceChildren();
  [...promptBank, ...state.personal].forEach(({ text, category, task }, i) => {
    if (
      (el("promptType").value && category !== el("promptType").value) ||
      !text
        .toLocaleLowerCase("tr")
        .includes(el("promptSearch").value.toLocaleLowerCase("tr")) ||
      (el("liked").checked && !state.likes?.[i])
    )
      return;
    const item = node("details", "", results);
    node("summary", category + " · " + task, item);
    node("p", text, item);
    action(
      "Düzenle",
      () => {
        fields.forEach((f) => (f.field.value = ""));
        fields[1].field.value = text;
        el("before").textContent = text;
        compose();
        fields[1].field.focus();
      },
      item,
    );
    action(
      state.likes?.[i] ? "Favoriden çıkar" : "Favoriye ekle",
      () => {
        state.likes ??= {};
        state.likes[i] = !state.likes[i];
        save();
        library();
      },
      item,
    );
  });
  if (!results.childElementCount) results.textContent = "Eşleşme yok.";
}
for (const name of new Set([...promptBank.map((p) => p.category), "Kişisel"]))
  el("promptType").add(new Option(name, name));
for (const key of ["promptSearch", "promptType", "liked"])
  el(key).oninput = library;
el("storePrompt").onclick = () => {
  const text = el("combined").textContent;
  if (!fields[1].field.value.trim()) return notifyUser("Önce bir amaç yaz.");
  if (state.personal.some((p) => p.text === text))
    return notifyUser("Bu istem zaten kayıtlı.");
  state.personal.push({
    text,
    task: fields[1].field.value.slice(0, 65),
    category: "Kişisel",
  });
  save();
  library();
  notifyUser("İstem kaydedildi.");
};
el("copyPrompt").onclick = async () => {
  try {
    await navigator.clipboard.writeText(el("combined").textContent);
    notifyUser("Kopyalandı");
  } catch {
    notifyUser("Metni seçip Ctrl+C ile kopyala.");
  }
};
compose();
function loadPromptRows() {
  if (location.hash === "#prompt" && !el("promptRows").childElementCount)
    library();
}
loadPromptRows();
addEventListener("hashchange", loadPromptRows);

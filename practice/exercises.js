// Each case contains an input, an expected result, and a short boundary note.
export const exercises = [
  [
    "Toplamı bul",
    "Başlangıç",
    "Bir depoya gelen koli sayılarını topla. Boş listede 0 döndür.",
    "Bir sayaç oluştur. Her kutuyu gördüğünde sayaca ekle.",
    "Döngü her adımda bir kutuyu hesaba katar. n kutu için n toplama yeterli.",
    "O(n)",
    [
      [[4, 7, 2], 13],
      [[], 0],
      [[9], 9],
      [[0, 0, 8, 3], 11],
      [[2, 2, 2], 6],
    ],
    `let toplam = 0;
for (const adet of veri) {
  toplam += adet;
  izle({adet, toplam});
}
return toplam;`,
  ],
  [
    "En sıcak gün",
    "Başlangıç",
    "Sıcaklık listesinin en büyük değerini bul. Boşsa null döndür.",
    "Başlangıç değerini sıfır seçersen bütün günler soğuk olduğunda ne olur?",
    "İlk gün geçici liderdir. Daha sıcak bir gün gördüğünde lideri değiştir.",
    "O(n)",
    [
      [[8, 12, 9], 12],
      [[-9, -2], -2],
      [[], null],
      [[3], 3],
      [[7, 7, 1], 7],
    ],
    `if (!veri.length) return null;
let rekor = veri[0];
for (const derece of veri) {
  if (derece > rekor) rekor = derece;
  izle({derece, rekor});
}
return rekor;`,
  ],
  [
    "Tekrarları çıkar",
    "Başlangıç",
    "Ürün kodlarını ilk göründükleri sırada, her birini yalnız bir kez içeren bir diziye dönüştür.",
    "Set, bir değerin daha önce eklenip eklenmediğini tutar.",
    "Kümeye aynı kodu tekrar eklemek sırayı değiştirmez. Sonucu diziye çevir.",
    "O(n) ortalama",
    [
      [
        [4, 4, 2, 4, 3],
        [4, 2, 3],
      ],
      [[], []],
      [
        [2, 1, 2, 1],
        [2, 1],
      ],
      [
        ["a", "A", "a"],
        ["a", "A"],
      ],
      [[0, 0], [0]],
    ],
    `const kodlar = new Set();
for (const kod of veri) {
  kodlar.add(kod);
  izle({kod, boyut: kodlar.size});
}
return [...kodlar];`,
  ],
  [
    "İkili arama",
    "Orta",
    "Artan sıralı benzersiz sayılarda hedefin sıfırdan başlayan indeksini döndür. Bulamazsan -1 döndür. Dizinin yarısını her adımda ele.",
    "Girdi [dizi, hedef]. Ortadaki sayı hedefin altındaysa soldaki tüm sayıları eleyebilirsin.",
    "Sol ve sağ sınır birbirini geçtiğinde aranacak değer kalmaz. Testler sonucu denetler, süre karmaşıklığını ölçmez.",
    "O(log n)",
    [
      [[[2, 4, 8, 12, 14], 12], 3],
      [[[], 8], -1],
      [[[2], 2], 0],
      [[[1, 3, 9], 5], -1],
      [[[-5, 0, 7], -5], 0],
    ],
    `const [dizi, hedef] = veri;
let sol = 0, sag = dizi.length - 1;
while (sol <= sag) {
  const orta = Math.floor((sol + sag) / 2);
  izle({sol, orta, sag, deger:dizi[orta]});
  if (dizi[orta] === hedef) return orta;
  if (dizi[orta] < hedef) sol = orta + 1;
  else sag = orta - 1;
}
return -1;`,
  ],
  [
    "İki fiyat",
    "Orta",
    "[fiyatlar, bütçe] girdisinde toplamı bütçeye eşit iki farklı ürün varsa true döndür.",
    "Her fiyatı bütçeden çıkar. Farkı daha önce gördün mü?",
    "Önce kontrol edip sonra eklemek aynı ürünü iki kere kullanmayı engeller.",
    "O(n) ortalama",
    [
      [[[7, 4, 2, 6], 10], true],
      [[[5], 10], false],
      [[[5, 5], 10], true],
      [[[], 0], false],
      [[[1, 2, 3], 9], false],
    ],
    `const [liste, butce] = veri;
const onceki = new Set();
for (const fiyat of liste) {
  const fark = butce - fiyat;
  izle({fiyat, fark, var:onceki.has(fark)});
  if (onceki.has(fark)) return true;
  onceki.add(fiyat);
}
return false;`,
  ],
  [
    "Parantez denetimi",
    "Orta",
    "Yalnız () ve [] içeren metin doğru sırada kapanıyorsa true döndür.",
    "En son açılan parantez ilk kapanmalı. Bir yığın kullan.",
    "Açılışta beklediğin kapanışı yığına at. Kapanışta tepedekiyle karşılaştır. Sonda yığın boş olmalı.",
    "O(n)",
    [
      ["([])", true],
      ["([)]", false],
      ["", true],
      ["]", false],
      ["[()", false],
      ["()[]", true],
    ],
    `const yigin = [];
for (const harf of veri) {
  if (harf === "(") yigin.push(")");
  else if (harf === "[") yigin.push("]");
  else if (yigin.pop() !== harf) return false;
  izle({harf, beklenen:yigin.join("")});
}
return yigin.length === 0;`,
  ],
  [
    "En yoğun üç gün",
    "Orta",
    "Art arda üç günlük toplamların en büyüğünü bul. Üçten az gün varsa null döndür.",
    "Pencereye gireni ekle, çıkanı çıkar.",
    "Bir önceki toplamı kullanarak aynı üç elemanı tekrar tekrar toplamazsın.",
    "O(n)",
    [
      [[2, 3, 4, 9, 1], 16],
      [[5, 7], null],
      [[-3, -2, -1, -7], -6],
      [[1, 2, 3], 6],
      [[8, 8, 8, 1, 1], 24],
    ],
    `if (veri.length < 3) return null;
let toplam = 0, en = -Infinity;
for (let i=0; i<veri.length; i++) {
  toplam += veri[i];
  if (i >= 3) toplam -= veri[i-3];
  if (i >= 2) {
    en = Math.max(en, toplam);
    izle({gun:i+1, toplam, en});
  }
}
return en;`,
  ],
  [
    "Merdiven yolları",
    "Orta",
    "Bir veya iki basamak çıkabilirsin. n basamağı kaç farklı şekilde çıkarsın? n = 0 için bir yol kabul et.",
    "Son adımın uzunluğuna göre önceki iki sonucu topla.",
    "Dinamik programlama önceki alt problemlerin sonuçlarını saklar. Burada iki sayı yeterli.",
    "O(n)",
    [
      [4, 5],
      [0, 1],
      [1, 1],
      [8, 34],
      [12, 233],
    ],
    `let a=1, b=1;
for(let i=2;i<=veri;i++){
  [a,b]=[b,a+b];
  izle({basamak:i, yol:b});
}
return b;`,
  ],
  [
    "En kısa rota",
    "İleri",
    "Girdi her durağın gidebildiği komşu indekslerinin listesi. 0’dan son durağa gereken en az adımı veya ulaşılamıyorsa -1 döndür.",
    "Bir kuyruk kullan. Yeni komşuya bulunduğun mesafenin bir fazlasını ata.",
    "Genişlik öncelikli arama eşit maliyetli kenarları katman katman işler. Her düğüm ilk ziyaretinde en kısa mesafeyi alır.",
    "O(V + E)",
    [
      [[[1, 2], [3], [4], [], []], 2],
      [[[]], 0],
      [[[1], [0], []], -1],
      [[[0, 1], [2], [3], []], 3],
      [[[2], [], []], 1],
    ],
    `const uzak = veri.map(()=>-1), kuyruk = [0];
uzak[0]=0;
for (const durak of kuyruk) {
  for (const k of veri[durak]) {
    if (uzak[k] !== -1) continue;
    uzak[k]=uzak[durak]+1;
    kuyruk.push(k);
    izle({durak,k,mesafe:uzak[k]});
  }
}
return uzak.at(-1);`,
  ],
  [
    "Token sayacı",
    "AI",
    "Boşluklarla ayrılmış kelimelerde tam olarak ‘model’ yazanların sayısını bul. Noktalama ve büyük harfleri değiştirme.",
    "Birden çok boşluk olabilir. Her kelimeyi ayrı karşılaştır.",
    "Bu basit bir kelime parçalama örneği. LLM’lerde aynı kelime birkaç alt parçaya ayrılabilir.",
    "O(n)",
    [
      ["bir model bir model", 2],
      ["modeller model", 1],
      ["Model model.", 0],
      ["", 0],
      ["model   model", 2],
    ],
    `let n=0;
for(const parca of veri.split(/\\s+/)){
  if(parca==="model") n++;
  izle({parca,n});
}
return n;`,
  ],
  [
    "Sıradaki token",
    "AI",
    "[eğitim metni, kelime] girdisinde bu kelimeden sonra en sık gelen kelimeyi döndür. Eşitlikte ilk görüleni, ardıl yoksa null döndür.",
    "Ardışık kelime çiftlerini say. İkinci geçişte en sık ardılı seç.",
    "Bu iki kelimelik istatistik dil modelinin basit bir örneğidir. Bağlamı bir kelimeyle sınırlıdır.",
    "O(n) ortalama",
    [
      [["mavi tekne mavi deniz mavi tekne", "mavi"], "tekne"],
      [["a b a c", "a"], "b"],
      [["tek", "tek"], null],
      [["a b", "c"], null],
      [["a b a c a c a b", "a"], "b"],
    ],
    `const [metin, aranan]=veri;
const a=metin.split(/\\s+/), say=new Map();
for(let i=0;i<a.length-1;i++){
  if(a[i]!==aranan)continue;
  const x=a[i+1];
  say.set(x,(say.get(x)||0)+1);
  izle({aday:x,adet:say.get(x)});
}
let secim=null, rekor=0;
for(const [x,n] of say)if(n>rekor){secim=x;rekor=n}
return secim;`,
  ],
  [
    "Araç seçici",
    "AI",
    "[araçlar, bütçe] girdisinde izinli ve bütçeyi aşmayan en ucuz aracın adını döndür. Araçlar [ad, maliyet, izin] biçiminde. Eşitlikte ilki, uygun araç yoksa null.",
    "Önce izin ve bütçe kontrolü yap. Sonra fiyat karşılaştır.",
    "Bir ajanın aracı tanıması onu kullanmaya yetmez. Politika ve kaynak sınırı karardan önce denetlenir.",
    "O(n)",
    [
      [
        [
          [
            ["ara", 3, true],
            ["yaz", 1, false],
          ],
          4,
        ],
        "ara",
      ],
      [[[], 2], null],
      [[[["oku", 4, true]], 3], null],
      [
        [
          [
            ["x", 2, true],
            ["y", 2, true],
          ],
          2,
        ],
        "x",
      ],
      [
        [
          [
            ["a", 1, true],
            ["b", 0, true],
          ],
          2,
        ],
        "b",
      ],
    ],
    `const [araclar, butce]=veri;
let ad=null, en=Infinity;
for(const [isim,fiyat,izin] of araclar){
  if(izin && fiyat<=butce && fiyat<en){ad=isim;en=fiyat}
  izle({isim,izin,secim:ad});
}
return ad;`,
  ],
];

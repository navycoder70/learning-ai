for (const [name, goal, task, benefit, limit, url] of toolGuides) {
  const box = node("details", "", el("toolsList"));
  node("summary", name + " · " + goal, box);
  node("p", "İlk adım · " + task + ".", box);
  node("p", benefit + ". " + limit + ".", box);
  node("a", "Resmî kılavuz ↗", box).href = url;
}
const jobs = [
  ["Yazılımcılar", 4, 0],
  ["Öğretmenler", 2, 42],
  ["Öğrenciler", 2, 43],
  ["Muhasebeciler", 3, 30],
  ["İnsan kaynakları", 3, 49],
  ["Veri analistleri", 5, 36],
  ["İçerik üreticileri", 8, 60],
  ["E-ticaret çalışanları", 3, 90],
  ["Perakende ve planlama uzmanları", 5, 31],
];
for (const [name, route, idx] of jobs) {
  const box = node("details", "", el("jobs"));
  node("summary", name, box);
  node("p", promptBank[idx].text, box);
  action(
    "Önerilen rota · " + routes[route][0],
    () => {
      state.route = route;
      save();
      showRoutes();
      render();
      location.hash = "rota";
    },
    box,
  );
}
const navClose = action(
  "Kapat",
  () => {
    menu(false);
    el("menu").focus();
  },
  el("rail"),
);
navClose.id = "navClose";
el("rail").prepend(navClose);
const modules = [
  "Temeller",
  "İstemler",
  "Python",
  "Makine öğrenmesi",
  "Derin öğrenme",
  "Üretken AI",
  "RAG",
  "Ajanlar ve MCP",
  "Uygulama",
];
const units = [
  [6, 15, 0, 16],
  [7, 17, 8],
  [12, 18, 19],
  [1, 2, 3, 4, 5, 20, 21, 22, 23, 24, 25],
  [13, 26, 27, 28],
  [29, 30, 31, 32],
  [14, 33],
  [9, 10, 11, 34, 35, 39],
  [36, 37, 38],
];
const unit = buildSelect(
  "Ders grubu",
  ["Tümü", ...modules],
  el("dersler").querySelector(".bar"),
);
unit.id = "unit";
unit.onchange = render;
const explore = node("div", "", el("ana"));
explore.className = "tiles";
for (const [title, id, desc] of [
  ["Rotanı seç", "rota", "On farklı öğrenme yolu"],
  ["Projeleri keşfet", "projeler", "Ev fiyatından satış tahminine"],
  ["Yeni dersler", "dersler", "RAG, sinir ağları ve otomasyon"],
]) {
  const link = node("a", "", explore);
  link.href = "#" + id;
  node("strong", title, link);
  link.append(desc);
}
const tagline = node(
  "p",
  "Yapay zekâyı Türkçe öğren. Deneyerek keşfet. Kendi geleceğini inşa et.",
  el("ana"),
);
function draftStore() {
  const req = indexedDB.open("learning-ai", 1);
  req.onupgradeneeded = () => req.result.createObjectStore("drafts");
  req.onsuccess = () => {
    const db = req.result;
    const read = db.transaction("drafts").objectStore("drafts").get("prompt");
    read.onsuccess = () => {
      if (Array.isArray(read.result) && fields.every((f) => !f.field.value)) {
        fields.forEach((f, i) => (f.field.value = read.result[i] ?? ""));
        compose();
      }
    };
    el("editorFields").addEventListener("input", () => {
      db.transaction("drafts", "readwrite")
        .objectStore("drafts")
        .put(
          fields.map((f) => f.field.value),
          "prompt",
        );
    });
  };
}
try {
  draftStore();
} catch {
  notifyUser("Taslak otomatik kaydı kullanılamıyor.");
}

const excerpts = [
  [
    "Ahırın avlusunda oynarken aşağıda, gümüş söğütler altında görünmeyen derenin hazin şırıltısını işitirdik.",
    false,
  ],
  [
    "Evimiz iç çitin büyük kestane ağaçları arkasında kaybolmuş gibiydi.",
    false,
  ],
  [
    "Güneş samanlığın duvarını geçince babamın ayak seslerine benzeyen bir çıtırtı duyardık.",
    true,
  ],
  [
    "Eski çeşmenin taşına adımızı kazımıştık, şimdi oradan geçerken önce o taşı ararım.",
    true,
  ],
].sort(() => Math.random() - 0.5);
function guessRound(i = 0, correct = 0) {
  const panel = el("guessText");
  panel.replaceChildren();
  if (i === excerpts.length) {
    node("h3", correct + " / " + i + " doğru", panel);
    node(
      "p",
      "Duyusal ayrıntılar ve kişisel anlatım iki tür metinde de görülebilir. Üslup tek başına yazarı kanıtlamaz. Kaynak ve metin geçmişini kontrol et.",
      panel,
    );
    action("Tekrar dene", () => guessRound(), panel);
    return;
  }
  const [text, isAI] = excerpts[i];
  node("blockquote", text, panel);
  const controls = node("div", "", panel);
  for (const [name, guess] of [
    ["İnsan", false],
    ["Yapay zekâ", true],
  ])
    action(
      name,
      () => {
        controls.replaceChildren();
        node(
          "p",
          (guess === isAI ? "Doğru. " : "Bu kez diğer seçenek. ") +
            (isAI
              ? "Bu cümle üretildi. Geçmiş zaman ve yer ayrıntıları anı hissi verebilir."
              : "Bu cümle Kaşağı’dan. Betimleme öykünün girişinde geçiyor."),
          controls,
        );
        action(
          "Devam",
          () => guessRound(i + 1, correct + Number(guess === isAI)),
          controls,
        );
      },
      controls,
    );
}
guessRound();
el("edge").onclick = () => flip("0-0:1-0");
for (const [name, url, topic] of JSON.parse(el("resourceData").textContent)) {
  const line = node("p", topic + " · ", el("refs"));
  node("a", name + " ↗", line).href = url;
}

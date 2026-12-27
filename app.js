const pages = [
  ["ana", "Ana Sayfa", "House", "Genel"],
  ["panel", "Öğrenme Panelim", "ChartNoAxesCombined"],
  ["rota", "Yol Haritaları", "Map"],
  ["dersler", "AI Akademi", "BookOpen", "Öğren"],
  ["araclar", "AI Araçları", "Boxes"],
  ["meslek", "Mesleğine Göre", "GraduationCap"],
  ["sozluk", "AI Sözlüğü", "BookMarked"],
  ["kaynaklar", "Kaynak Kütüphanesi", "Library"],
  ["atolye", "AI Laboratuvarı", "FlaskConical", "Uygula"],
  ["lab", "Algoritma Deneyleri", "Boxes"],
  ["algoritma", "Algoritma çöz", "CodeXml"],
  ["dil-modeli", "Dil modeli eğit", "BrainCircuit"],
  ["ajan-kur", "Ajan oluştur", "Bot"],
  ["prompt", "Prompt Atölyesi", "Sparkles"],
  ["python", "Python Atölyesi", "CodeXml"],
  ["mcp", "MCP Laboratuvarı", "Bot"],
  ["projeler", "Projeler", "FolderKanban"],
  ["gunluk", "Günlük Görevler", "Target", "Kendini geliştir"],
  ["gorev", "Model Görevleri", "ChartNoAxesCombined"],
  ["insan", "İnsan mı, AI mı?", "BrainCircuit"],
  ["basari", "Başarılarım", "Trophy"],
  ["test", "Test Merkezi", "ClipboardCheck"],
  ["gundem", "AI Gündemi", "Newspaper", "Keşfet"],
  ["tarih", "AI Tarihçesi", "History"],
  ["sss", "Sıkça Sorulan Sorular", "CircleHelp"],
];
const icon = (name) =>
  '<svg aria-hidden="true" width="20" height="20" viewBox="0 0 24 24" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" fill="none">' +
  paths[name] +
  "</svg>";
document
  .querySelectorAll("[data-icon]")
  .forEach((node) => (node.innerHTML = icon(node.dataset.icon)));
el("links").innerHTML = pages
  .map(
    ([id, title, symbol, group]) =>
      (group ? "<small>" + group + "</small>" : "") +
      '<a href="#' +
      id +
      '">' +
      icon(symbol) +
      title +
      "</a>",
  )
  .join("");
let toastTimer;
function notifyUser(message) {
  el("toast").hidden = false;
  el("toast").textContent = message;
  clearTimeout(toastTimer);
  toastTimer = setTimeout(() => (el("toast").hidden = true), 3200);
}
function setTheme() {
  document.body.classList.toggle("light", state.light === true);
  el("theme").innerHTML = icon(state.light ? "Moon" : "Sun");
}
setTheme();
el("theme").onclick = () => {
  state.light = !state.light;
  save();
  setTheme();
};
const mobile = matchMedia("(max-width:900px)");
function menu(open) {
  document.body.classList.toggle("expanded", open);
  el("menu").setAttribute("aria-expanded", String(open));
  el("veil").hidden = !mobile.matches || !open;
  requestAnimationFrame(redraw);
}
el("menu").onclick = () => menu(!document.body.classList.contains("expanded"));
mobile.onchange = () => menu(!mobile.matches);
el("veil").onclick = () => menu(false);
el("links").onclick = () => {
  if (mobile.matches) menu(false);
};
function redraw() {
  if (!el("ana").hidden) drawNet();
  if (!el("atolye").hidden) updateStudio();
  if (!el("gorev").hidden) drawCase();
  if (!el("lab").hidden && typeof drawLab === "function") drawLab();
}
function navigate() {
  el("searchBox").close();
  const [id, title] =
    pages.find(([key]) => key === location.hash.slice(1)) || pages[0];
  for (const page of document.querySelectorAll("main>section"))
    page.hidden = page.id !== id;
  for (const link of el("links").children)
    if (link.href)
      link.setAttribute(
        "aria-current",
        link.hash === "#" + id ? "page" : "false",
      );
  document.title = title + " · Learning AI";
  el("crumb").textContent = "Learning AI  /  " + title;
  window.scrollTo(0, 0);
  refresh();
  redraw();
  if (typeof progressReport === "function" && state.activity) progressReport();
  if (id === "rota" && typeof showRoutes === "function") showRoutes();
}
function search() {
  const term = el("query").value.trim().toLocaleLowerCase("tr");
  el("hits").replaceChildren();
  const items = pages
    .map(([id, title]) => [title, () => (location.hash = id)])
    .concat(
      lessons.map(([topic, title], i) => [
        topic + " · " + title,
        () => openLesson(i),
      ]),
    );
  if (term) {
    concepts.forEach(([en, tr], i) =>
      items.push([
        tr + " · " + en,
        () => {
          location.hash = "sozluk";
          el("word").value = en;
          el("letter").value = "";
          el("category").value = "";
          el("stars").checked = false;
          showTerms();
        },
      ]),
    );
    projects.forEach(([title], i) =>
      items.push([
        title,
        () => {
          location.hash = "projeler";
          const box = el("projectList").children[i];
          box.open = true;
          setTimeout(() => box.scrollIntoView({ block: "center" }), 60);
        },
      ]),
    );
  }
  for (const [title, action] of items) {
    if (!title.toLocaleLowerCase("tr").includes(term)) continue;
    const button = document.createElement("button");
    button.textContent = title;
    button.onclick = () => {
      el("searchBox").close();
      action();
    };
    el("hits").append(button);
  }
  if (!el("hits").children.length)
    el("hits").textContent = "Eşleşme yok. Daha kısa bir sözcük dene.";
}
el("find").onclick = () => {
  search();
  el("searchBox").showModal();
  el("query").focus();
};
el("query").oninput = search;
document.addEventListener("keydown", (e) => {
  if ((e.ctrlKey || e.metaKey) && e.key.toLowerCase() === "k") {
    e.preventDefault();
    el("find").click();
  }
  if (e.key === "Escape" && el("searchBox").open) {
    e.preventDefault();
    el("searchBox").close();
  } else if (e.key === "Escape" && mobile.matches) menu(false);
});
state.version = 2;
state.earned ??= {};
function refresh() {
  lessons.forEach((_, i) => {
    if (state[i] === 2) state.earned["lesson" + i] ??= 10;
  });
  const points = Object.values(state.earned).reduce((a, b) => a + b, 0);
  el("xp").textContent = points + " XP";
  el("stats").replaceChildren();
  const heading = document.createElement("h3");
  heading.textContent = el("count").textContent + " · " + points + " XP";
  el("stats").append(heading);
  const next = nextLesson();
  el("start").textContent =
    next < 0
      ? "Dersleri gözden geçir"
      : state[next]
        ? "Devam et · " + lessons[next][1]
        : "Ücretsiz Öğrenmeye Başla";
  el("start").onclick = () =>
    !state.answers && state.last == null && state.route == null
      ? (location.hash = "panel")
      : next < 0
        ? (location.hash = "dersler")
        : openLesson(next);
  for (const i of pathOrder)
    if (state[i]) {
      const line = document.createElement("button");
      line.textContent =
        (state[i] === 2 ? "✓ " : "Devam et · ") + lessons[i][1];
      line.onclick = () => openLesson(i);
      el("stats").append(line);
    }
  save();
}
el("shortcuts").innerHTML = [
  [
    "dersler",
    "BookOpen",
    "Temelleri öğren",
    "Kısa dersler ve kendi çözüm defterin",
  ],
  [
    "atolye",
    "FlaskConical",
    "Modelini eğit",
    "Sekiz veri seti ve canlı grafikler",
  ],
  ["mcp", "Bot", "Bir ajan çalıştır", "Araç çağrılarını adım adım izle"],
]
  .map(
    ([key, symbol, title, desc]) =>
      '<a href="#' +
      key +
      '">' +
      icon(symbol) +
      "<strong>" +
      title +
      "</strong>" +
      desc +
      "</a>",
  )
  .join("");
el("exportData").onclick = () => {
  const a = document.createElement("a");
  a.href = URL.createObjectURL(
    new Blob([JSON.stringify(state)], { type: "application/json" }),
  );
  a.download = "learning-ai.json";
  a.click();
  setTimeout(() => URL.revokeObjectURL(a.href), 1000);
};
el("importData").onchange = async (e) => {
  const file = e.target.files[0];
  if (!file) return;
  try {
    const data = JSON.parse(await file.text());
    const record = (value) =>
      value && typeof value === "object" && !Array.isArray(value);
    for (const key of [
      "earned",
      "activity",
      "notes",
      "errors",
      "likes",
      "stars",
      "picks",
    ])
      if (key in data && !record(data[key])) throw Error();
    if (
      data.personal &&
      (!Array.isArray(data.personal) ||
        data.personal.some(
          (p) => !p || typeof p.text !== "string" || typeof p.task !== "string",
        ))
    )
      throw Error();
    if (
      data.route != null &&
      (!Number.isInteger(data.route) || !routes[data.route])
    )
      throw Error();
    if (
      data.last != null &&
      (!Number.isInteger(data.last) || !lessons[data.last])
    )
      throw Error();
    if (data.started != null && !Number.isSafeInteger(data.started))
      throw Error();
    if (
      data.answers &&
      (!Array.isArray(data.answers) ||
        data.answers.length !== 5 ||
        data.answers.some(
          (v, i) => !Number.isInteger(v) || v < 0 || v > [2, 1, 1, 9, 2][i],
        ))
    )
      throw Error();
    if (
      data.version !== 2 ||
      !data.earned ||
      Object.values(data.earned).some(
        (v) => !Number.isSafeInteger(v) || v < 0 || v > 100,
      ) ||
      lessons.some((_, i) => ![undefined, 1, 2].includes(data[i])) ||
      Object.values(data.picks || {}).some((n) => ![0, 1, 2].includes(n))
    )
      throw Error();
    if (confirm("Mevcut ilerlemenin yerine bu yedek yüklensin mi?")) {
      localStorage.setItem("learning-ai-v1", JSON.stringify(data));
      location.reload();
    }
  } catch {
    notifyUser("Geçerli bir Learning AI yedeği seç.");
  } finally {
    e.target.value = "";
  }
};
const muted = new Set();
let neurons = [],
  edges = [];
function drawNet() {
  const c = el("net"),
    w = c.clientWidth,
    h = 230;
  if (!w) return;
  c.width = w * 2;
  c.height = h * 2;
  const ctx = c.getContext("2d");
  ctx.scale(2, 2);
  neurons = [];
  edges = [];
  let previous = [];
  [3, 5, 4, 1].forEach((size, l) => {
    const layer = [];
    for (let i = 0; i < size; i++) {
      const key = l + "-" + i;
      const x = 22 + (l * (w - 44)) / 3,
        y = 20 + ((i + 0.5) * (h - 40)) / size;
      let sum = 0;
      previous.forEach((n, j) => {
        const edge = n.key + ":" + key;
        edges.push({ key: edge, a: n, b: { x, y } });
        const weight = muted.has(edge) ? 0 : Math.cos(i + j * l) * 1.4;
        sum += weight * n.value;
        ctx.strokeStyle = weight > 0 ? "#818cf8" : "#22d3ee";
        ctx.globalAlpha = weight === 0 ? 0.04 : 0.18 + 0.65 * Math.abs(n.value);
        ctx.lineWidth = 1.6;
        ctx.beginPath();
        ctx.moveTo(n.x, n.y);
        ctx.lineTo(x, y);
        ctx.stroke();
      });
      const value = muted.has(key)
        ? 0
        : l
          ? Math.tanh(sum)
          : [el("signal").value / 100, 0.4, -0.25][i];
      layer.push({ key, x, y, value });
    }
    neurons.push(...layer);
    previous = layer;
  });
  ctx.globalAlpha = 1;
  for (const n of neurons) {
    ctx.fillStyle = muted.has(n.key)
      ? "#334155"
      : n.value > 0
        ? "#a5b4fc"
        : "#22d3ee";
    ctx.beginPath();
    ctx.arc(n.x, n.y, 7 + Math.abs(n.value) * 6, 0, Math.PI * 2);
    ctx.fill();
  }
  el("out").textContent = "Çıkış " + fmt(previous[0].value);
}
function flip(key) {
  if (muted.has(key)) muted.delete(key);
  else muted.add(key);
  drawNet();
}
el("net").onclick = (e) => {
  const dist = (n) => Math.hypot(n.x - e.offsetX, n.y - e.offsetY);
  const closest = neurons.reduce((a, b) => (dist(a) < dist(b) ? a : b));
  if (dist(closest) < 16) return flip(closest.key);
  for (const { a, b, key } of edges) {
    const t = (e.offsetX - a.x) / (b.x - a.x);
    if (t >= 0 && t <= 1 && Math.abs(e.offsetY - a.y - t * (b.y - a.y)) < 6)
      return flip(key);
  }
};
el("neuron").onclick = () => flip("1-1");
el("signal").oninput = drawNet;
addEventListener("resize", drawNet);
addEventListener("hashchange", navigate);
menu(!mobile.matches);
navigate();

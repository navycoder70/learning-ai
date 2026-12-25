state.activity ??= {};
state.started ??= dayIndex();
const levels = [
  "AI Meraklısı",
  "AI Kaşifi",
  "Prompt Ustası",
  "Veri Kaşifi",
  "Model Geliştirici",
  "AI Uzmanı",
  "AI Mühendisi",
  "AI Mimarı",
];
const badges = [
  "İlk Adım",
  "İlk Modelim",
  "İlk Promptum",
  "7 Günlük Seri",
  "30 Günlük Seri",
  "Test Ustası",
  "Python Başlangıcı",
  "MCP Kaşifi",
  "Proje Ustası",
];
function progressReport() {
  const log = state.activity;
  const keys = Object.keys(state.earned);
  const has = (prefix) => keys.some((k) => k.startsWith(prefix));
  const total = Object.values(state.earned).reduce((sum, x) => sum + x, 0);
  const level = Math.min(7, Math.floor(total / 100));
  const today = dayIndex();
  let streak = 0,
    longest = 0;
  for (const d of Object.keys(log)
    .map(Number)
    .sort((a, b) => a - b)) {
    streak = log[d - 1] ? streak + 1 : 1;
    longest = Math.max(longest, streak);
  }
  if (!log[today] && !log[today - 1]) streak = 0;
  const achieved = [
    has("lesson"),
    has("lab"),
    state.personal.length,
    longest >= 7,
    longest >= 30,
    has("quiz"),
    has("python"),
    has("mcp"),
    has("project"),
  ];
  const root = el("awards");
  root.replaceChildren();
  node(
    "h3",
    levels[level] + " · " + total + " XP · " + streak + " günlük seri",
    root,
  );
  node(
    "p",
    "Ders 10 · Test 20 · Laboratuvar 30 · Günlük görev 25 · Proje 100 XP",
    root,
  );
  const calendar = node("div", "", root);
  calendar.className = "calendar";
  for (let i = today - 90; i <= today; i++) {
    const tile = node("span", "", calendar);
    tile.className = log[i] ? "lit" : "";
    tile.title =
      new Date(i * 86400000).toLocaleDateString("tr", { timeZone: "UTC" }) +
      " · " +
      (log[i] || 0) +
      " XP";
    tile.setAttribute("role", "img");
    tile.setAttribute("aria-label", tile.title);
  }
  node(
    "p",
    "Son 91 gün · " + calendar.querySelectorAll(".lit").length + " aktif gün",
    root,
  );
  badges.forEach((b, i) => node("div", (achieved[i] ? "✓ " : "○ ") + b, root));
  const day = Math.max(0, today - state.started) % 30;
  const index = pathOrder[day];
  el("today").replaceChildren();
  node(
    "h3",
    "Günün kavramı · " + concepts[today % concepts.length][1],
    el("today"),
  );
  node("p", concepts[today % concepts.length][2], el("today"));
  node("h3", "Günün istemi", el("today"));
  node("p", promptBank[today % promptBank.length].text, el("today"));
  node("a", "Günlük görev · " + lessons[index][1] + " →", el("today")).href =
    "#gunluk";
  const daily = el("days");
  daily.replaceChildren();
  for (let i = 0; i < 30; i++) {
    const id = pathOrder[i];
    const panel = node("details", "", daily);
    panel.open = i === day;
    node("summary", i + 1 + ". gün · " + lessons[id][1], panel);
    node("p", "5 dk konu · 8 dk uygulama · 5 dk test", panel);
    node("p", lessons[id][3], panel);
    action("Defter ve ders", () => openLesson(id), panel);
    action("5 soruluk test", () => startQuiz(id), panel);
  }
}
function renderProjects() {
  const root = el("projectList");
  projects.forEach(([title, task, method, code, answer, more], i) => {
    const box = node("details", "", root);
    node("summary", (state.earned["project" + i] ? "✓ " : "") + title, box);
    node(
      "small",
      i < 5
        ? "Başlangıç · 15 dk"
        : i < 12
          ? "Orta · 25 dk"
          : "İleri hazırlık · 35 dk",
      box,
    );
    node("p", task + " " + method, box);
    node("p", "Beklenen çıktı · " + answer, box);
    const solution = node("details", "", box);
    node("summary", "Örnek veri ve Python çözümü", solution);
    node("pre", code, solution);
    node("p", "Geliştir · " + more, box);
    const checks = [
      "Girdileri belirledim",
      "Çıktıyı kontrol ettim",
      "Farklı bir girdi denedim",
    ].map((t) => {
      const label = node("label", "", box);
      const input = node("input", "", label);
      input.type = "checkbox";
      label.append(t);
      return input;
    });
    action(
      "Python’da aç",
      () => {
        exercises[5] = [title, code, task, answer];
        if (pySelect.options.length === 5) pySelect.add(new Option(title, 5));
        else pySelect.options[5].text = title;
        pySelect.selectedIndex = 5;
        resetPython();
        location.hash = "python";
      },
      box,
    );
    action(
      "Projeyi tamamla",
      () => {
        if (!checks.every((c) => c.checked))
          return notifyUser("Önce kontrol listesini tamamla.");
        reward("project" + i, 100);
        box.querySelector("summary").textContent = "✓ " + title;
      },
      box,
    );
  });
}
renderProjects();
progressReport();
save();
el("download").addEventListener("click", () => reward("labRegression", 30));
el("advance").addEventListener("click", () => {
  if (el("advance").disabled) reward("mcpDemo", 30);
});
action(
  "Deneyi tamamla",
  () => reward("lab" + chooser.selectedIndex, 30),
  el("lab"),
);

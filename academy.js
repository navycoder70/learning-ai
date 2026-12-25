const el = (id) => document.getElementById(id);
let state = {};
try {
  state = JSON.parse(localStorage.getItem("learning-ai-v1")) || {};
} catch {}
let active = 0;
function save() {
  try {
    localStorage.setItem("learning-ai-v1", JSON.stringify(state));
  } catch {
    document.querySelector("footer").textContent =
      "Tarayıcı kayda izin vermiyor. İlerlemen bu oturum boyunca görünür.";
  }
}
function nextLesson() {
  if (
    state[state.last] === 1 &&
    (!routes[state.route] || routes[state.route][1].includes(state.last))
  )
    return state.last;
  const route = routes[state.route]?.[1];
  if (route) {
    const next = route.find((i) => state[i] !== 2);
    if (next != null) return next;
  }
  const ongoing = lessons.findIndex((_, i) => state[i] === 1);
  return ongoing >= 0 ? ongoing : (pathOrder.find((i) => !state[i]) ?? -1);
}
el("resume").onclick = () => openLesson(nextLesson());
el("notes").oninput = () => {
  state.notes ??= {};
  state.notes[active] = el("notes").value;
  save();
};
function render() {
  const next = nextLesson();
  el("resume").hidden = next < 0;
  if (next >= 0)
    el("resume").textContent =
      (state[next] === 1 ? "Devam et · " : "Başla · ") + lessons[next][1];
  const done = lessons.filter((_, i) => state[i] === 2).length;
  el("count").textContent = done + " / " + lessons.length + " ders tamamlandı";
  el("meter").max = lessons.length;
  el("meter").value = done;
  el("cards").replaceChildren();
  pathOrder.forEach((i) => {
    if (
      el("unit")?.selectedIndex &&
      !units[el("unit").selectedIndex - 1].includes(i)
    )
      return;
    const [topic, title, body] = lessons[i];
    const status = ["Başlanmadı", "Çalışıyorum", "Tamamlandı"][state[i] || 0];
    if (el("filter").selectedIndex && el("filter").value !== status) return;
    const card = document.createElement("article");
    card.innerHTML =
      "<small>" +
      topic +
      " · " +
      status +
      "</small><h3>" +
      title +
      "</h3><p>" +
      body.split(". ")[0].replace(/\.$/, "") +
      ".</p><button>Dersi aç</button>";
    card.querySelector("button").onclick = () => openLesson(i);
    el("cards").append(card);
  });
  if (!el("cards").children.length)
    el("cards").textContent = "Bu durumda henüz ders yok.";
}
function openLesson(i) {
  active = i;
  state.last = i;
  el("notes").value = state.notes?.[i] || "";
  save();
  if (!state[i]) {
    state[i] = 1;
    save();
  }
  ["topic", "title", "body", "exercise", "answer"].forEach(
    (key, j) => (el(key).textContent = lessons[i][j]),
  );
  el("examples").replaceChildren();
  for (const example of examples[i]) {
    const item = document.createElement("li");
    item.textContent = example;
    el("examples").append(item);
  }
  el("lesson").querySelector("details").open = false;
  el("toggle").textContent =
    state[i] === 2 ? "Çalışıyorum olarak işaretle" : "Dersi tamamla";
  lessonExtra(i);
  el("lesson").showModal();
  render();
}
el("toggle").onclick = () => {
  state[active] = state[active] === 2 ? 1 : 2;
  if (state[active] === 2) reward("lesson" + active, 10);
  save();
  el("lesson").close();
  render();
  refresh();
};
el("closeLesson").onclick = () => el("lesson").close();
el("filter").onchange = render;
render();

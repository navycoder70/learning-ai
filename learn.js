const node = (tag, text, parent) => {
  const n = document.createElement(tag);
  n.textContent = text;
  parent?.append(n);
  return n;
};
function action(title, fn, parent) {
  const b = node("button", title, parent);
  b.onclick = fn;
  return b;
}
function buildSelect(label, options, parent) {
  const wrapper = node("label", label, parent),
    list = node("select", "", wrapper);
  options.forEach((o, i) => list.add(new Option(o, i)));
  return list;
}
function onboarding() {
  const panel = el("profile");
  panel.replaceChildren();
  node("h3", "Sana uygun öğrenme rotası", panel);
  const answers = [
    ["Bilgi seviyen", "Başlangıç", "Orta", "İleri"],
    ["Yazılım biliyor musun?", "Hayır", "Evet"],
    ["Python biliyor musun?", "Hayır", "Evet"],
    ["Hedefin", ...routes.map((r) => r[0])],
    ["Günlük süre", "15 dakika", "30 dakika", "60 dakika"],
  ].map(([q, ...opts], i) => {
    const list = buildSelect(q, opts, panel);
    list.selectedIndex = state.answers?.[i] ?? 0;
    return list;
  });
  action(
    "Rotamı öner",
    () => {
      state.answers = answers.map((l) => l.selectedIndex);
      const [level, dev, py, goal] = state.answers;
      state.route = goal || (!dev ? 1 : level && py ? 6 : level ? 4 : 0);
      save();
      location.hash = "rota";
      showRoutes();
    },
    panel,
  );
}
function showRoutes() {
  const root = el("routeList");
  root.replaceChildren();
  routes.forEach(([name, ids, goal], i) => {
    const box = node("details", "", root);
    box.open = state.route === i;
    node("summary", (state.route === i ? "✓ " : "") + name, box);
    const mins = ids.length * 10;
    node(
      "p",
      goal +
        " · " +
        mins +
        " dk · Yaklaşık " +
        Math.ceil(mins / [15, 30, 60][state.answers?.[4] ?? 0]) +
        " gün",
      box,
    );
    node(
      "small",
      i === 6 || i === 4
        ? "Ön koşul · Temel programlama"
        : "Ön bilgi gerekmiyor",
      box,
    );
    const list = node("ol", "", box);
    ids.forEach((id) =>
      action(
        (state[id] === 2 ? "✓ " : "") + lessons[id][1],
        () => openLesson(id),
        node("li", "", list),
      ),
    );
    action(
      "Bu rotayı seç",
      () => {
        state.route = i;
        save();
        showRoutes();
        render();
        refresh();
        notifyUser(name);
      },
      box,
    );
  });
}
function showTerms() {
  const list = el("termList");
  list.replaceChildren();
  concepts.forEach(([en, tr, desc], i) => {
    const id = Math.floor(i / 5);
    if (
      ![en, tr, desc]
        .join(" ")
        .toLocaleLowerCase("tr")
        .includes(el("word").value.toLocaleLowerCase("tr")) ||
      (el("letter").value && en[0] !== el("letter").value) ||
      (el("category").value && lessons[id][0] !== el("category").value) ||
      (el("stars").checked && !state.stars?.[i])
    )
      return;
    const box = node("details", "", list);
    node("summary", tr + " (" + en + ")", box);
    node("p", desc + ".", box);
    node("p", lessons[id][2], box);
    node("p", examples[id][0], box);
    node("small", "İlgili · " + concepts[id * 5 + ((i + 1) % 5)][1], box);
    action(
      state.stars?.[i] ? "Favoriden çıkar" : "Favoriye ekle",
      () => {
        state.stars ??= {};
        state.stars[i] = !state.stars[i];
        save();
        showTerms();
      },
      box,
    );
    action(lessons[id][1], () => openLesson(id), box);
    node("a", "Kaynak · 25.12.2026 ↗", box).href = reading(id);
  });
  if (!list.childElementCount)
    list.textContent = "Bu filtrelerle eşleşen terim yok.";
}
function lessonExtra(i) {
  const panel = el("explainLevel");
  panel.replaceChildren();
  const [goal, error, math, code] = lessonNotes[i];
  const sequence = routes[state.route]?.[1].includes(i)
    ? routes[state.route][1]
    : pathOrder;
  const pos = sequence.indexOf(i);
  node(
    "small",
    (pos < 10 ? "Başlangıç" : pos < 21 ? "Orta" : "İleri") +
      " · 10 dk · " +
      (pos ? "Önce " + lessons[sequence[pos - 1]][1] : "Ön bilgi gerekmiyor"),
    panel,
  );
  node("p", goal, panel);
  const level = buildSelect(
    "Anlatım",
    ["10 yaş", "Yeni başlayan", "Yazılımcı", "Matematiksel"],
    panel,
  );
  const desc = node("pre", "", panel);
  level.value = state.level ?? 1;
  function change() {
    desc.textContent = [examples[i][0], lessons[i][2], code, math][
      level.selectedIndex
    ];
  }
  level.onchange = () => {
    state.level = level.selectedIndex;
    save();
    change();
  };
  change();
  const bottom = el("extra");
  bottom.replaceChildren();
  node("p", "Dikkat · " + error, bottom);
  node("pre", math + "\n" + code, bottom);
  action(
    "Kodu Python’da dene",
    () => {
      el("lesson").close();
      pySelect.selectedIndex = 0;
      resetPython();
      el("pythonCode").value = code;
      el("assignment").textContent = goal;
      el("pythonCode").dataset.free = "true";
      highlight();
      location.hash = "python";
    },
    bottom,
  );
  for (const [en, tr, definition] of concepts.slice(i * 5, i * 5 + 5)) {
    const info = node("details", "", bottom);
    node("summary", tr + " (" + en + ")", info);
    node("p", definition, info);
  }
  node("p", "Özet · " + goal, bottom);
  node("small", "İçerik kontrolü · 25 Aralık 2026 ", bottom);
  node("a", "İleri okuma ↗", bottom).href = reading(i);
  action(
    "Mini test",
    () => {
      el("lesson").close();
      startQuiz(i);
    },
    bottom,
  );
  if (pos < sequence.length - 1)
    action(
      "Sonraki ders",
      () => {
        el("lesson").close();
        openLesson(sequence[pos + 1]);
      },
      bottom,
    );
  el("lesson").scrollTop = 0;
}
function startQuiz(mode) {
  location.hash = "test";
  const root = el("questions");
  const all = concepts.map((_, i) => i);
  const ids =
    typeof mode === "number"
      ? all.slice(mode * 5, mode * 5 + 5)
      : mode === "errors"
        ? all.filter((i) => state.errors?.[i])
        : mode === "daily"
          ? Array.from(
              { length: 5 },
              (_, i) => (dayIndex() + i * 13) % all.length,
            )
          : mode === "placement"
            ? [0, 18, 26, 36, 50, 65, 70]
            : all
                .sort(() => Math.random() - 0.5)
                .slice(0, mode === "exam" ? 25 : 10);
  let step = 0,
    score = 0;
  function question() {
    root.replaceChildren();
    if (!ids.length) {
      root.textContent = "Henüz tekrar edilecek yanlış yanıt yok.";
      return;
    }
    if (step === ids.length) {
      node("h3", score + " / " + step + " doğru", root);
      if (score >= step * 0.8) {
        reward("quiz" + mode + (mode === "daily" ? dayIndex() : ""), 20);
        if (
          mode === pathOrder[(dayIndex() - state.started) % 30] &&
          state[mode] === 2
        )
          reward("day" + dayIndex(), 25);
      }
      const review = ids.find((id) => state.errors[id]);
      if (mode === "placement")
        node(
          "p",
          score < 3
            ? "Temellerden başla."
            : score < 6
              ? "Orta düzey · Model atölyesini dene."
              : "İleri düzey · Ajanları keşfet.",
          root,
        );
      const lesson =
        review != null
          ? Math.floor(review / 5)
          : typeof mode === "number"
            ? mode
            : 9;
      action(
        "Önerilen ders · " + lessons[lesson][1],
        () => openLesson(lesson),
        root,
      );
      return;
    }
    const index = ids[step],
      [en, tr, desc] = concepts[index];
    const group = Math.floor(index / 5) * 5;
    node("small", "Soru " + (step + 1) + " / " + ids.length, root);
    const heading = node("h3", "", root);
    const choices = node("div", "", root);
    const alternatives = [
      index,
      group + ((index + 1) % 5),
      group + ((index + 3) % 5),
    ].sort(() => Math.random() - 0.5);
    function answer(ok, reason) {
      state.errors ??= {};
      state.errors[index] = !ok;
      save();
      if (ok) score++;
      choices.replaceChildren();
      node("p", (ok ? "Doğru. " : "Tekrar düşün. ") + reason, choices);
      action(
        step + 1 === ids.length ? "Sonucu gör" : "Devam et",
        () => {
          step++;
          question();
        },
        choices,
      );
    }
    const fact = tr + " (" + en + ") · " + desc + ".";
    const type = step % 6;
    if (type === 1) {
      const choice = Math.random() < 0.5 ? index : group + ((index + 1) % 5);
      heading.textContent =
        tr + " için bu tanım doğru mu? " + concepts[choice][2];
      for (const yes of [true, false])
        action(
          yes ? "Doğru" : "Yanlış",
          () => answer(yes === (choice === index), fact),
          choices,
        );
    } else if (type === 2) {
      heading.textContent =
        "Boşluğu doldur · " + desc + " için Türkçe terim ____";
      const input = node("input", "", choices);
      input.setAttribute("aria-label", "Türkçe terim");
      input.placeholder = tr[0] + "…";
      action(
        "Kontrol et",
        () =>
          answer(
            input.value.trim().toLocaleLowerCase("tr") ===
              tr.toLocaleLowerCase("tr"),
            fact,
          ),
        choices,
      );
    } else if (type === 3) {
      heading.textContent = "İngilizce terimi Türkçesiyle eşleştir · " + en;
      alternatives.forEach((j) =>
        action(concepts[j][1], () => answer(j === index, fact), choices),
      );
    } else if (type === 4) {
      const id = Math.floor(index / 5);
      heading.textContent = lessons[id][3];
      const others = [
        id,
        (id + 1) % lessons.length,
        (id + 3) % lessons.length,
      ].sort(() => Math.random() - 0.5);
      others.forEach((j) =>
        action(
          lessons[j][4],
          () => answer(j === id, lessons[id][4] + " " + lessonNotes[id][1]),
          choices,
        ),
      );
    } else if (type === 5) {
      const n = step + 1;
      heading.textContent =
        "Python çıktısını tahmin et · print(sum([" + n + ", 2]) / 2)";
      [n + 2, n / 2, (n + 2) / 2]
        .sort(() => Math.random() - 0.5)
        .forEach((v) =>
          action(
            fmt(v),
            () =>
              answer(
                v === (n + 2) / 2,
                "Önce toplam " +
                  (n + 2) +
                  " bulunur, ikiye bölünce " +
                  fmt((n + 2) / 2) +
                  " elde edilir.",
              ),
            choices,
          ),
        );
    } else {
      heading.textContent = desc + ". Bu hangi kavram?";
      alternatives.forEach((j) =>
        action(concepts[j][1], () => answer(j === index, fact), choices),
      );
    }
  }
  question();
}
function dayIndex() {
  const now = new Date();
  return Math.floor(
    (now.getTime() - now.getTimezoneOffset() * 60000) / 86400000,
  );
}
function reward(key, points) {
  if (state.earned[key]) return;
  state.earned[key] = points;
  state.activity[dayIndex()] = (state.activity[dayIndex()] || 0) + points;
  refresh();
  progressReport();
  notifyUser("+" + points + " XP");
}
onboarding();
showRoutes();
for (const [id, values] of [
  ["letter", concepts.map((c) => c[0][0])],
  ["category", lessons.map((l) => l[0])],
]) {
  for (const value of [...new Set(values)].sort())
    el(id).add(new Option(value, value));
}
for (const id of ["letter", "category", "word", "stars"])
  el(id).oninput = showTerms;
function loadDictionary() {
  if (location.hash === "#sozluk" && !el("termList").childElementCount)
    showTerms();
}
loadDictionary();
addEventListener("hashchange", loadDictionary);
for (const [key, label] of [
  ["exam", "Deneme sınavı"],
  ["placement", "Seviyemi belirle"],
  ["mixed", "Karışık sınav"],
  ["daily", "Günün 5 sorusu"],
  ["errors", "Yanlışlarım"],
])
  action(label, () => startQuiz(key), el("modes"));
const subject = buildSelect(
  "Konu",
  lessons.map((l) => l[1]),
  el("modes"),
);
action(
  "Konu testini başlat",
  () => startQuiz(subject.selectedIndex),
  el("modes"),
);
action(
  "Seviyemi Belirle",
  () => startQuiz("placement"),
  document.querySelector(".actions"),
);

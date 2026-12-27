export const esc = (s) =>
  String(s)
    .replaceAll("&", "&amp;")
    .replaceAll("<", "&lt;")
    .replaceAll(">", "&gt;")
    .replaceAll('"', "&quot;");
export const number = (n, k = 2) =>
  Number(n).toLocaleString("tr-TR", { maximumFractionDigits: k });
export const tag = (n, title, desc) =>
  `<div class="label">UYGULAMA · 0${n}</div><h2>${title}</h2><p>${desc}</p>`;
export const measure = (label, value) =>
  `<div class="metric"><small>${label}</small><strong>${esc(value)}</strong></div>`;
export function saveFile(data, name) {
  const url = URL.createObjectURL(
    new Blob([JSON.stringify(data, null, 2)], { type: "application/json" }),
  );
  const a = document.createElement("a");
  a.href = url;
  a.download = name;
  a.click();
  setTimeout(() => URL.revokeObjectURL(url), 1500);
}
export function record(key) {
  return Object.hasOwn(state.earned, "practice-" + key);
}
export function complete(key) {
  if (record(key)) return;
  reward("practice-" + key, 10);
  report();
}
export const links = [
  ["algoritma", "Algoritma çöz", 12],
  ["dil-modeli", "Dil modeli eğit", 3],
  ["ajan-kur", "Ajan oluştur", 3],
];
export function count(name) {
  const max = links.find((x) => x[0] === name)[2];
  return Array.from({ length: max }, (_, i) => record(name + i)).filter(Boolean)
    .length;
}
export function report() {
  for (const row of document.querySelectorAll("[data-practice-links]"))
    row.innerHTML = links
      .map(
        ([id, name, max], i) =>
          `<a href="#${id}"><small>0${i + 1} · ${count(id)}/${max} tamamlandı</small><b>${name} →</b><progress value="${count(id)}" max="${max}"></progress></a>`,
      )
      .join("");
}

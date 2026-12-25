const exercises = [
  [
    "Ortalama",
    "a = [4, 7, 10]\nprint(sum(a) / len(a))",
    "Listeye 15 ekle ve ortalamayı hesapla.",
    "9.0",
  ],
  [
    "Döngü",
    "for i in range(3):\n    print(i)",
    "Döngü 1, 2, 3 yazdırsın.",
    "1\n2\n3",
  ],
  [
    "Fonksiyon",
    "def tahmin(x):\n    return 4 + 3*x\nprint(tahmin(2))",
    "4 km için tahmin yazdır.",
    "16",
  ],
  [
    "Sözlük",
    "stok = {'elma': 8, 'armut': 3}\nprint(stok['elma'])",
    "Toplam stoğu yazdır.",
    "11",
  ],
  [
    "NumPy",
    "import numpy as np\nprint(np.mean([3, 5, 7]))",
    "Ortalamayı 6 yapmak için son değeri değiştir.",
    "6.0",
  ],
];
const pySelect = buildSelect(
  "Alıştırma",
  exercises.map((e) => e[0]),
  el("pyTask"),
);
let pyWorker;
function stopPython() {
  pyWorker?.terminate();
  pyWorker = null;
  el("runPy").disabled = false;
  el("stopPy").disabled = true;
  el("consolePy").classList.remove("loading");
}
function highlight() {
  const area = el("highlight");
  area.replaceChildren();
  for (const part of el("pythonCode").value.split(
    /(\b(?:for|in|def|return|if|else|print|import|as|range|len|sum)\b|\b\d+\b)/g,
  )) {
    if (
      /^(for|in|def|return|if|else|print|import|as|range|len|sum|\d+)$/.test(
        part,
      )
    )
      node("b", part, area);
    else area.append(part);
  }
  area.append("\n");
}
function resetPython() {
  delete el("pythonCode").dataset.free;
  stopPython();
  const [, code, task] = exercises[pySelect.selectedIndex];
  el("pythonCode").value = code;
  el("consolePy").textContent = "";
  el("assignment").textContent = task;
  highlight();
}
pySelect.onchange = resetPython;
el("resetPy").onclick = resetPython;
el("pythonCode").oninput = highlight;
el("pythonCode").onscroll = (e) => {
  el("highlight").scrollTop = e.target.scrollTop;
  el("highlight").scrollLeft = e.target.scrollLeft;
};
el("stopPy").onclick = () => {
  stopPython();
  el("consolePy").textContent = "Durduruldu.";
};
function pythonTask() {
  const base = "https://cdn.jsdelivr.net/pyodide/v0.27.7/full/";
  self.onmessage = async ({ data }) => {
    try {
      importScripts(base + "pyodide.js");
      const py = await loadPyodide({ indexURL: base });
      let output = "";
      await py.loadPackagesFromImports(data);
      py.setStdout({
        batched: (s) => {
          if (output.length < 8000) output += s + "\n";
        },
      });
      await py.runPythonAsync(data);
      self.postMessage({ output: output.trim() });
    } catch (error) {
      self.postMessage({ error: error.message });
    }
  };
}
el("runPy").onclick = () => {
  stopPython();
  const out = el("consolePy");
  out.textContent = "Python hazırlanıyor…";
  out.classList.add("loading");
  const url = URL.createObjectURL(
    new Blob(["(" + pythonTask.toString() + ")()"], {
      type: "text/javascript",
    }),
  );
  pyWorker = new Worker(url);
  URL.revokeObjectURL(url);
  el("runPy").disabled = true;
  el("stopPy").disabled = false;
  pyWorker.onerror = () => {
    stopPython();
    out.textContent = "Python yüklenemedi. İnternet bağlantını kontrol et.";
  };
  pyWorker.onmessage = ({ data }) => {
    stopPython();
    if (data.error) {
      const errors = {
        NameError: "Değişken adını kontrol et.",
        SyntaxError: "Parantez ve iki noktaları kontrol et.",
        IndentationError: "Girintileri hizala.",
        TypeError: "Değerlerin türlerini kontrol et.",
        ZeroDivisionError: "Sıfıra bölemezsin.",
      };
      out.textContent =
        (Object.entries(errors).find(([key]) =>
          data.error.includes(key),
        )?.[1] || "Bağlantıyı ve kodu kontrol et.") +
        "\n" +
        data.error.slice(-600);
      return;
    }
    if (typeof data.output !== "string") return;
    if (el("pythonCode").dataset.free) {
      out.textContent = data.output || "Kod tamamlandı.";
      return;
    }
    const pass = data.output === exercises[pySelect.selectedIndex][3];
    out.textContent =
      data.output +
      "\n" +
      (pass
        ? "✓ Beklenen çıktı doğru."
        : "Görev için çıktıyı yeniden kontrol et.");
    if (pass) reward("python" + pySelect.selectedIndex, 20);
  };
  pyWorker.postMessage(el("pythonCode").value);
};
resetPython();

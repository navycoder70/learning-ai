const datasetPicker = el("agentDataset");
scenarios.forEach(([name], i) => datasetPicker.add(new Option(name, i)));
datasetPicker.selectedIndex = 2;
let walkthrough;
function* demoSteps(dataset, x) {
  yield [
    "tools/list",
    "İstemci, sunucunun sunduğu araçları öğrenir.",
    ["compare_models", "predict"],
  ];
  const task = plan(dataset, x);
  let step = task.next();
  while (!step.done) {
    const request = step.value;
    const result = runTool(request.name, request.arguments);
    const message =
      request.name === "compare_models"
        ? "Araç, her modelin ortalama mutlak test hatasını (mae) döndürür. En küçük değerin model kimliğine bak."
        : "Ajan en düşük hatalı modelin kimliğini ikinci çağrıya ekledi. Araç tahmini hesapladı.";
    yield ["tools/call · " + request.name, message, { ...request, result }];
    step = task.next(result);
  }
  yield [
    "Deney tamamlandı",
    "Dört test noktası için ortalama mutlak hatalar",
    step.value,
  ];
}
function showStep(title, message, content, index) {
  el("agentFlow")
    .querySelectorAll("span")
    .forEach((part, i) =>
      part.classList.toggle(
        "lit",
        [[0], [1, 2], [2, 3], [1, 2, 3], [0]][index + 1].includes(i),
      ),
    );
  el("action").textContent = title;
  el("explain").textContent = message;
  el("payload").textContent =
    typeof content === "string"
      ? content
      : JSON.stringify(
          content,
          (_, v) => (typeof v === "number" ? Number(v.toFixed(2)) : v),
          2,
        );
  Array.from(el("steps").children).forEach((item, i) =>
    item.classList.toggle("active", index === i),
  );
}
function resetDemo() {
  const dataset = datasetPicker.selectedIndex;
  const [name, input, output] = scenarios[dataset];
  const x = el("agentX").valueAsNumber;
  el("agentInput").textContent = input;
  el("agentValue").textContent = x;
  el("localCommand").textContent = "npm run llm -- qwen3 " + dataset + " " + x;
  walkthrough = demoSteps(dataset, x);
  showStep(
    name,
    "En düşük test hatasına sahip modeli bul ve tahmin üret.",
    input + " = " + x + "\n" + output + " = ?",
    -1,
  );
  el("advance").textContent = "Ajanı başlat";
  el("advance").disabled = false;
  let index = 0;
  el("advance").onclick = () => {
    showStep(...walkthrough.next().value, index++);
    el("advance").disabled = index === 4;
    el("advance").textContent = index === 4 ? "Tamamlandı" : "Sonraki adım →";
  };
}
datasetPicker.onchange = resetDemo;
el("agentX").oninput = resetDemo;
el("restart").onclick = resetDemo;
resetDemo();

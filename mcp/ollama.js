import engine from "../engine.js";

async function chat(request) {
  let response;
  try {
    response = await fetch("http://127.0.0.1:11434/api/chat", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(request),
      signal: AbortSignal.timeout(120000),
    });
  } catch (error) {
    throw new Error(
      "Yerel Ollama yanıt vermedi. Ollama çalışıyor mu? " + error.message,
    );
  }
  const data = await response.json();
  if (!response.ok) throw new Error(data.error || "Ollama isteği başarısız.");
  return data.message;
}

export async function askModel(model, dataset, x, tools, call, send = chat) {
  const schema = tools.map(({ name, description, inputSchema }) => ({
    type: "function",
    function: { name, description, parameters: inputSchema },
  }));
  const messages = [
    {
      role: "system",
      content:
        "Önce compare_models çağır. En küçük mae değerine sahip modelin id alanıyla predict çağır. Her adımda tek araç çağır. Sonuçları aldıktan sonra seçimini tek Türkçe cümleyle açıkla.",
    },
    {
      role: "user",
      content:
        engine.scenarios[dataset][0] +
        " için dataset=" +
        dataset +
        ", x=" +
        x +
        ". En düşük test hatalı modeli kullanarak tahmin yap.",
    },
  ];
  let scores;
  let prediction;
  for (let turn = 0; turn < 5; turn++) {
    const answer = await send({
      model,
      messages,
      tools: schema,
      stream: false,
    });
    messages.push(answer);
    const calls = answer.tool_calls ?? [];
    if (!calls.length) {
      if (prediction && answer.content?.trim()) return answer.content;
      messages.push({
        role: "user",
        content: prediction
          ? "Sonucu açıkla."
          : scores
            ? "Şimdi predict çağır."
            : "Önce compare_models çağır.",
      });
      continue;
    }
    if (calls.length !== 1)
      throw new Error("Her adımda yalnızca bir araç çağrısı bekleniyor.");
    const { name, arguments: args } = calls[0].function;
    if (
      args?.dataset !== dataset ||
      prediction ||
      name !== (scores ? "predict" : "compare_models")
    ) {
      throw new Error("Beklenmeyen araç veya veri seti. İşlem durduruldu.");
    }
    if (scores) {
      const best = Math.min(...scores.map((s) => s.mae));
      if (
        args.x !== x ||
        !scores.some((s) => s.id === args.model && s.mae === best)
      )
        throw new Error("Model seçimi veya giriş değeri görevle uyuşmuyor.");
    }
    const result = await call({ name, arguments: args });
    if (name === "compare_models") scores = result;
    else prediction = result;
    console.log("Araç sonucu", result);
    messages.push({
      role: "tool",
      tool_name: name,
      content: JSON.stringify(result),
    });
  }
  throw new Error("Beş adımda görev tamamlanamadı.");
}

import { Client } from "@modelcontextprotocol/sdk/client/index.js";
import { StdioClientTransport } from "@modelcontextprotocol/sdk/client/stdio.js";
import { fileURLToPath } from "node:url";
import engine from "../engine.js";

import { askModel } from "./ollama.js";
const args = process.argv.slice(2);
const useModel = args[0] === "--llm";
const model = useModel ? (args.splice(0, 2)[1] ?? "qwen3") : null;
const dataset = Number(args[0] ?? 2);
const x = Number(args[1] ?? 10);
if (
  !Number.isInteger(dataset) ||
  !engine.scenarios[dataset] ||
  !Number.isFinite(x) ||
  x < 1 ||
  x > 12
) {
  console.error(
    "Veri seti için 0–7 arasında bir tam sayı, giriş için 1–12 arasında bir değer gir.",
  );
  process.exit(1);
}
const client = new Client({ name: "learning-ai-agent", version: "1.0.0" });
const transport = new StdioClientTransport({
  command: process.execPath,
  args: [fileURLToPath(new URL("./server.js", import.meta.url))],
});
try {
  await client.connect(transport);
  const { tools } = await client.listTools();
  console.log(engine.scenarios[dataset][0], engine.scenarios[dataset][1], x);
  console.log(
    "tools/list",
    tools.map((t) => t.name),
  );
  async function call(request) {
    if (!tools.some((t) => t.name === request.name))
      throw new Error("Araç bulunamadı");
    console.log("tools/call", request);
    const response = await client.callTool(request);
    if (response.isError) throw new Error(response.content[0].text);
    return JSON.parse(response.content[0].text);
  }
  if (useModel) {
    console.log(await askModel(model, dataset, x, tools, call));
  } else {
    const task = engine.plan(dataset, x);
    let step = task.next();
    while (!step.done) step = task.next(await call(step.value));
    console.log(step.value);
  }
} catch (error) {
  console.error(error.message);
  process.exitCode = 1;
} finally {
  await client.close();
}

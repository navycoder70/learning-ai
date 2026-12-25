import { Client } from "@modelcontextprotocol/sdk/client/index.js";
import { StdioClientTransport } from "@modelcontextprotocol/sdk/client/stdio.js";
import { fileURLToPath } from "node:url";
import engine from "../engine.js";

const dataset = Number(process.argv[2] ?? 2);
const x = Number(process.argv[3] ?? 10);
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
  const task = engine.plan(dataset, x);
  let step = task.next();
  while (!step.done) {
    if (!tools.some((t) => t.name === step.value.name))
      throw new Error("Araç bulunamadı");
    console.log("tools/call", step.value);
    const response = await client.callTool(step.value);
    if (response.isError) throw new Error(response.content[0].text);
    step = task.next(JSON.parse(response.content[0].text));
  }
  console.log(step.value);
} finally {
  await client.close();
}

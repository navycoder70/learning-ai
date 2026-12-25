import { McpServer } from "@modelcontextprotocol/sdk/server/mcp.js";
import { StdioServerTransport } from "@modelcontextprotocol/sdk/server/stdio.js";
import { z } from "zod";
import engine from "../engine.js";

const server = new McpServer({ name: "learning-ai", version: "1.0.0" });
const dataset = z
  .number()
  .int()
  .min(0)
  .max(engine.scenarios.length - 1)
  .describe(engine.scenarios.map(([name], i) => i + " = " + name).join(", "));
function register(name, description, inputSchema) {
  server.registerTool(name, { description, inputSchema }, async (args) => ({
    content: [
      { type: "text", text: JSON.stringify(engine.runTool(name, args)) },
    ],
  }));
}
register(
  "compare_models",
  "Üç modelin ortalama mutlak test hatalarını hesapla.",
  { dataset },
);
register("predict", "Seçilen modelle tahmin üret.", {
  dataset,
  model: z
    .number()
    .int()
    .min(0)
    .max(2)
    .describe("0 ortalama, 1 doğrusal, 2 ikinci derece"),
  x: z.number().min(1).max(12),
});
await server.connect(new StdioServerTransport());

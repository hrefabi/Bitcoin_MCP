import type { McpServer } from "@modelcontextprotocol/sdk/server/mcp.js";
import { mempoolService } from "../services/mempool.service.js";
import { runTool } from "../utils/validation.js";

export function registerNetworkTools(server: McpServer): void {
  server.tool(
    "get-network-stats",
    "Retorna estatísticas atuais da mempool, taxas recomendadas e altura da rede.",
    {},
    () =>
      runTool("get-network-stats", async () => {
        const [mempool, fees, tipHeight] = await Promise.all([
          mempoolService.getJson("mempool"),
          mempoolService.getJson("v1/fees/recommended"),
          mempoolService.getText("blocks/tip/height"),
        ]);
        const height = Number(tipHeight.trim());
        if (!Number.isSafeInteger(height) || height < 0) {
          throw new Error("A API retornou uma altura de bloco inválida.");
        }
        return { altura: height, mempool, taxas_recomendadas: fees };
      }),
  );
}

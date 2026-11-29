import type { McpServer } from "@modelcontextprotocol/sdk/server/mcp.js";
import { mempoolService } from "../services/mempool.service.js";
import { runTool } from "../utils/validation.js";

export function registerAcceleratorTools(server: McpServer): void {
  server.tool(
    "get-public-accelerations",
    "Lista acelerações públicas ativas. Esta ferramenta é somente leitura.",
    {},
    () =>
      runTool("get-public-accelerations", () =>
        mempoolService.getServicesJson("accelerator/accelerations"),
      ),
  );
}

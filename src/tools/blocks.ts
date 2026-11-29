import type { McpServer } from "@modelcontextprotocol/sdk/server/mcp.js";
import { z } from "zod";
import { mempoolService } from "../services/mempool.service.js";
import type { Block } from "../types/index.js";
import { blockHashSchema, runTool } from "../utils/validation.js";

const blockHeightSchema = z.number().int().min(0).max(Number.MAX_SAFE_INTEGER);

export function registerBlockTools(server: McpServer): void {
  server.tool(
    "get-block",
    "Retorna os detalhes de um bloco Bitcoin pelo hash.",
    { hash: blockHashSchema.describe("Hash do bloco") },
    ({ hash }) =>
      runTool("get-block", () =>
        mempoolService.getJson(`block/${encodeURIComponent(hash)}`),
      ),
  );

  server.tool(
    "get-block-header",
    "Retorna o cabeçalho hexadecimal de um bloco Bitcoin.",
    { hash: blockHashSchema.describe("Hash do bloco") },
    ({ hash }) =>
      runTool("get-block-header", () =>
        mempoolService.getText(
          `block/${encodeURIComponent(hash)}/header`,
        ),
      ),
  );

  server.tool(
    "get-block-by-height",
    "Retorna os detalhes do bloco Bitcoin em uma altura específica.",
    { height: blockHeightSchema.describe("Altura do bloco") },
    ({ height }) =>
      runTool("get-block-by-height", async () => {
        const hash = (
          await mempoolService.getText(`block-height/${height}`)
        ).trim();
        const validHash = blockHashSchema.parse(hash);
        return mempoolService.getJson(`block/${encodeURIComponent(validHash)}`);
      }),
  );

  server.tool(
    "get-block-height",
    "Retorna a altura do bloco mais recente da rede Bitcoin.",
    {},
    () =>
      runTool("get-block-height", async () => {
        const value = Number(
          (await mempoolService.getText("blocks/tip/height")).trim(),
        );
        if (!Number.isSafeInteger(value) || value < 0) {
          throw new Error("A API retornou uma altura de bloco inválida.");
        }
        return { height: value };
      }),
  );

  server.tool(
    "get-block-timestamp",
    "Retorna o timestamp Unix e ISO de um bloco Bitcoin.",
    { hash: blockHashSchema.describe("Hash do bloco") },
    ({ hash }) =>
      runTool("get-block-timestamp", async () => {
        const block: Block = z.object({
          id: z.string(),
          height: z.number(),
          timestamp: z.number(),
        }).passthrough().parse(
          await mempoolService.getJson(`block/${encodeURIComponent(hash)}`),
        );
        return {
          block_hash: block.id,
          height: block.height,
          timestamp_unix: block.timestamp,
          timestamp_iso: new Date(block.timestamp * 1000).toISOString(),
        };
      }),
  );
}

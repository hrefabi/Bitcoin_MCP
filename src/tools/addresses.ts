import type { McpServer } from "@modelcontextprotocol/sdk/server/mcp.js";
import { z } from "zod";
import { mempoolService } from "../services/mempool.service.js";
import { addressSchema, runTool, txidSchema } from "../utils/validation.js";

export function registerAddressTools(server: McpServer): void {
  server.tool(
    "get-address-transactions",
    "Lista transações de um endereço Bitcoin. Use after_txid para buscar a próxima página.",
    {
      address: addressSchema.describe("Endereço Bitcoin"),
      after_txid: txidSchema.optional().describe("Último txid da página anterior"),
    },
    ({ address, after_txid }) =>
      runTool("get-address-transactions", () => {
        const suffix = after_txid
          ? `/chain/${encodeURIComponent(after_txid)}`
          : "";
        return mempoolService.getJson(
          `address/${encodeURIComponent(address)}/txs${suffix}`,
        );
      }),
  );

  server.tool(
    "get-address-utxo",
    "Lista os UTXOs não gastos de um endereço Bitcoin.",
    { address: addressSchema.describe("Endereço Bitcoin") },
    ({ address }) =>
      runTool("get-address-utxo", () =>
        mempoolService.getJson(`address/${encodeURIComponent(address)}/utxo`),
      ),
  );

  server.tool(
    "get-address",
    "Retorna o resumo de saldo e atividade de um endereço Bitcoin.",
    { address: addressSchema.describe("Endereço Bitcoin") },
    ({ address }) =>
      runTool("get-address", () =>
        mempoolService.getJson(`address/${encodeURIComponent(address)}`),
      ),
  );
}

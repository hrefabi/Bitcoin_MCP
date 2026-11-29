import type { McpServer } from "@modelcontextprotocol/sdk/server/mcp.js";
import { z } from "zod";
import { mempoolService } from "../services/mempool.service.js";
import type { Transaction } from "../types/index.js";
import { runTool, txidSchema } from "../utils/validation.js";

const transactionSchema = z.object({
  txid: z.string(),
  fee: z.number(),
  vin: z.array(z.unknown()),
  vout: z.array(z.unknown()),
  status: z.object({
    confirmed: z.boolean(),
    block_height: z.number().optional(),
    block_hash: z.string().optional(),
    block_time: z.number().optional(),
  }),
}).passthrough();

export function registerTransactionTools(server: McpServer): void {
  server.tool(
    "get-transaction",
    "Resumo de uma transação de Bitcoin pelo txid.",
    { txid: txidSchema.describe("ID da transação (64 caracteres hexadecimais)") },
    ({ txid }) =>
      runTool("get-transaction", async () => {
        const transaction = transactionSchema.parse(
          await mempoolService.getJson(`tx/${encodeURIComponent(txid)}`),
        );
        return {
          txid: transaction.txid,
          confirmada: transaction.status.confirmed,
          bloco: transaction.status.block_height ?? null,
          taxa_sats: transaction.fee,
          entradas: transaction.vin.length,
          saidas: transaction.vout.length,
        };
      }),
  );

  server.tool(
    "get-transaction-status",
    "Retorna o status de confirmação de uma transação Bitcoin.",
    { txid: txidSchema.describe("ID da transação") },
    ({ txid }) =>
      runTool("get-transaction-status", () =>
        mempoolService.getJson(`tx/${encodeURIComponent(txid)}/status`),
      ),
  );

  server.tool(
    "get-transaction-merkle-proof",
    "Retorna a prova Merkle de uma transação confirmada.",
    { txid: txidSchema.describe("ID da transação") },
    ({ txid }) =>
      runTool("get-transaction-merkle-proof", () =>
        mempoolService.getJson(
          `tx/${encodeURIComponent(txid)}/merkle-proof`,
        ),
      ),
  );

  server.tool(
    "get-transaction-times",
    "Retorna os horários de primeira observação e confirmação, quando disponíveis.",
    { txid: txidSchema.describe("ID da transação") },
    ({ txid }) =>
      runTool("get-transaction-times", async () => {
        const [rawTransaction, rawTimes] = await Promise.all([
          mempoolService.getJson(`tx/${encodeURIComponent(txid)}`),
          mempoolService.getJson(
            `v1/transaction-times?txId%5B%5D=${encodeURIComponent(txid)}`,
          ),
        ]);
        const transaction: Transaction = transactionSchema.parse(rawTransaction);
        const times = z.array(z.number()).parse(rawTimes);
        const firstSeen = times[0] > 0 ? times[0] : null;
        const blockTime = transaction.status.confirmed
          ? transaction.status.block_time ?? null
          : null;

        return {
          txid: transaction.txid,
          first_seen_unix: firstSeen,
          confirmed_at_unix: blockTime,
          confirmation_duration_seconds:
            firstSeen !== null && blockTime !== null
              ? blockTime - firstSeen
              : null,
        };
      }),
  );
}

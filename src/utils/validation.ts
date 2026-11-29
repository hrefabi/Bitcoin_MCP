import { z } from "zod";

export const txidSchema = z
  .string()
  .regex(/^[0-9a-fA-F]{64}$/, "O txid deve ter 64 caracteres hexadecimais.");

export const blockHashSchema = z
  .string()
  .regex(/^[0-9a-fA-F]{64}$/, "O hash do bloco deve ter 64 caracteres hexadecimais.");

export const addressSchema = z
  .string()
  .min(14)
  .max(120)
  .regex(/^[a-zA-Z0-9]+$/, "O endereço deve conter apenas caracteres alfanuméricos.");

export function jsonResult(value: unknown) {
  return {
    content: [{ type: "text" as const, text: JSON.stringify(value, null, 2) }],
  };
}

export async function runTool(
  name: string,
  operation: () => Promise<unknown>,
) {
  try {
    return jsonResult(await operation());
  } catch (error) {
    const message = error instanceof Error ? error.message : String(error);
    console.error(`[${name}] ${message}`);
    return {
      isError: true,
      content: [{ type: "text" as const, text: `Falha em ${name}: ${message}` }],
    };
  }
}

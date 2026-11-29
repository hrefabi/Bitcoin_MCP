import { StdioServerTransport } from "@modelcontextprotocol/sdk/server/stdio.js";
import { createServer } from "./server/server.js";
import { logger } from "./utils/logger.js";

async function main(): Promise<void> {
  const server = createServer();
  const transport = new StdioServerTransport();

  try {
    await server.connect(transport);
    logger.info("Servidor MCP iniciado e aguardando conexões.");
  } catch (error) {
    logger.error("Erro ao iniciar o servidor MCP.", error);
    process.exitCode = 1;
  }
}

void main();

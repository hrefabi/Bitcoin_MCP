import { McpServer } from "@modelcontextprotocol/sdk/server/mcp.js";
import { registerAddressTools } from "../tools/addresses.js";
import { registerAcceleratorTools } from "../tools/accelerator.js";
import { registerBlockTools } from "../tools/blocks.js";
import { registerNetworkTools } from "../tools/network.js";
import { registerTransactionTools } from "../tools/transactions.js";

export function createServer(): McpServer {
  const server = new McpServer({
    name: "Blockchain MCP Server",
    version: "1.0.0",
  });

  registerAddressTools(server);
  registerAcceleratorTools(server);
  registerBlockTools(server);
  registerNetworkTools(server);
  registerTransactionTools(server);

  return server;
}

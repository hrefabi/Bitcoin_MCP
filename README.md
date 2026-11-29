# Bitcoin MCP

English | [Português](./README.pt-BR.md)

A [Model Context Protocol](https://modelcontextprotocol.io/) server for querying Bitcoin blockchain data through the public [mempool.space](https://mempool.space/) API. MCP communication uses `stdio`.

## Features

| Area | Tools |
| --- | --- |
| Transactions | `get-transaction`, `get-transaction-status`, `get-transaction-merkle-proof`, `get-transaction-times` |
| Addresses | `get-address`, `get-address-transactions`, `get-address-utxo` |
| Blocks | `get-block`, `get-block-by-height`, `get-block-header`, `get-block-height`, `get-block-timestamp` |
| Network | `get-network-stats` |
| Accelerator | `get-public-accelerations` (read-only) |

Tools validate their inputs and return JSON data. The server does not broadcast transactions or submit acceleration requests.

## Run locally

Requires Node.js and npm.

```bash
npm ci
npm start
```

For security and reproducibility, `package-lock.json` is kept and distributed with the project. It records dependency versions and integrity hashes; use `npm ci` in clean environments to install the exact locked dependencies.

The MCP process waits for connections over `stdio` and is usually started by an MCP client. The [`.mcp.json`](./.mcp.json) file contains the local configuration:

```json
{
  "mcpServers": {
    "mcp-blockchain-info": {
      "type": "stdio",
      "command": "npm",
      "args": ["run", "start"]
    }
  }
}
```

Open the project in your MCP client so it can start the server from the project root.

## Configuration

Both variables are optional; the defaults point to the public mempool.space API.

| Variable | Default |
| --- | --- |
| `MEMPOOL_API_URL` | `https://mempool.space/api` |
| `MEMPOOL_SERVICES_API_URL` | `https://mempool.space/api/v1/services` |

Example values are in [`src/config/.env.example`](./src/config/.env.example). The project reads variables from the process environment and does not load `.env` files automatically. Set them in the MCP client's environment or in your terminal before starting the server.

## Development

```bash
npm run typecheck
npm test
```

## Project structure

```text
src/
├── main.ts       # stdio server entry point
├── config/       # Environment configuration and variable example
├── server/       # MCP server setup and tool registration
├── services/     # mempool.space API client
├── tools/        # Address, block, network, and transaction tools
├── types/        # Shared types
└── utils/        # Validation, validation tests, responses, and logger
```

## Project status

This project has not yet been packaged as a Node.js package or published to a package registry or remote repository. For now, it runs locally. Preparing and publishing the package is tracked as a future task.

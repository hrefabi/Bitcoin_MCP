# Bitcoin MCP

[English](./README.md) | Português

Servidor [Model Context Protocol](https://modelcontextprotocol.io/) para consultar dados da blockchain Bitcoin pela API pública da [mempool.space](https://mempool.space/). A comunicação MCP usa `stdio`.

## Funcionalidades

| Área | Ferramentas |
| --- | --- |
| Transações | `get-transaction`, `get-transaction-status`, `get-transaction-merkle-proof`, `get-transaction-times` |
| Endereços | `get-address`, `get-address-transactions`, `get-address-utxo` |
| Blocos | `get-block`, `get-block-by-height`, `get-block-header`, `get-block-height`, `get-block-timestamp` |
| Rede | `get-network-stats` |
| Acelerador | `get-public-accelerations` (somente leitura) |

As ferramentas validam os parâmetros e retornam os dados em JSON. O servidor não transmite transações nem envia solicitações de aceleração.

## Executar localmente

Requer Node.js e npm.

```bash
npm ci
npm start
```

Por segurança e reprodutibilidade, o `package-lock.json` é mantido e distribuído junto com o projeto. Ele registra as versões e os hashes de integridade das dependências; use `npm ci` em ambientes limpos para instalar exatamente as dependências registradas.

O processo MCP aguarda conexões por `stdio` e normalmente é iniciado por um cliente MCP. O arquivo [`.mcp.json`](./.mcp.json) contém a configuração local:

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

Abra o projeto no cliente MCP para que ele inicie o servidor a partir da raiz do projeto.

## Configuração

As duas variáveis são opcionais; os valores padrão apontam para a API pública da mempool.space.

| Variável | Padrão |
| --- | --- |
| `MEMPOOL_API_URL` | `https://mempool.space/api` |
| `MEMPOOL_SERVICES_API_URL` | `https://mempool.space/api/v1/services` |

Os valores de exemplo estão em [`src/config/.env.example`](./src/config/.env.example). O projeto lê variáveis do ambiente do processo e não carrega arquivos `.env` automaticamente. Configure-as no ambiente do cliente MCP ou no terminal antes de iniciar o servidor.

## Desenvolvimento

```bash
npm run typecheck
npm test
```

## Estrutura do projeto

```text
src/
├── main.ts       # Ponto de entrada do servidor stdio
├── config/       # Configuração do ambiente e exemplo de variáveis
├── server/       # Configuração do servidor MCP e registro das ferramentas
├── services/     # Cliente da API mempool.space
├── tools/        # Ferramentas de endereços, blocos, rede e transações
├── types/        # Tipos compartilhados
└── utils/        # Validação, testes de validação, respostas e logger
```

## Estado do projeto

Este projeto ainda não foi empacotado como pacote Node.js nem publicado em um registry ou repositório remoto. Por enquanto, é executado localmente. Preparar e publicar o pacote está registrado como tarefa futura.

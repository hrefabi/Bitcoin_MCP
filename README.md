# Bitcoin MCP

Servidor [Model Context Protocol](https://modelcontextprotocol.io/) para consultar dados da blockchain Bitcoin pela API pública da [mempool.space](https://mempool.space/). A comunicação MCP usa `stdio`.

## Funcionalidades

| Área | Ferramentas |
| --- | --- |
| Transações | `get-transaction`, `get-transaction-status`, `get-transaction-merkle-proof`, `get-transaction-times` |
| Endereços | `get-address`, `get-address-transactions`, `get-address-utxo` |
| Blocos | `get-block`, `get-block-by-height`, `get-block-header`, `get-block-height`, `get-block-timestamp` |
| Rede | `get-network-stats` |
| Acelerador | `get-public-accelerations` (somente leitura) |

As ferramentas validam os parâmetros e retornam os dados em JSON. O servidor não envia transações nem solicita acelerações.

## Executar localmente

Requer Node.js e npm.

```bash
npm ci
npm start
```

Por segurança e reprodutibilidade, o `package-lock.json` é mantido e distribuído junto com o projeto. Ele registra as versões e integridades das dependências; em instalações limpas, use `npm ci` para instalar exatamente o que está registrado.

O processo MCP fica aguardando conexões em `stdio`; normalmente, ele é iniciado pelo seu cliente MCP. O arquivo [`.mcp.json`](./.mcp.json) já contém a configuração local:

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

As variáveis são opcionais; os padrões apontam para a API pública da mempool.space.

| Variável | Padrão |
| --- | --- |
| `MEMPOOL_API_URL` | `https://mempool.space/api` |
| `MEMPOOL_SERVICES_API_URL` | `https://mempool.space/api/v1/services` |

Os valores de exemplo estão em [`src/config/.env.example`](./src/config/.env.example). O projeto lê variáveis do ambiente do processo; não carrega arquivos `.env` automaticamente. Configure-as no ambiente do cliente MCP ou no terminal antes de iniciar o servidor.

## Desenvolvimento

```bash
npm run typecheck
npm test
```

## Estrutura

```text
src/
├── main.ts       # Inicialização do servidor stdio
├── config/       # Configuração do ambiente e exemplo de variáveis
├── server/       # Criação e registro das ferramentas MCP
├── services/     # Cliente HTTP da API mempool.space
├── tools/        # Ferramentas de endereços, blocos, rede e transações
├── types/        # Tipos compartilhados
└── utils/        # Validação, testes de validação, respostas e logger
```

## Estado do projeto

Este projeto ainda não foi empacotado como pacote Node.js nem publicado em um registry ou repositório remoto. Por enquanto, é executado localmente. Preparar o pacote e sua publicação está registrado como tarefa futura da sessão.

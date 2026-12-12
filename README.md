# Plataforma de ensino de inglês

Node 24, npm 11, Git e Docker Compose. Instale dependências com `npm ci`.

```powershell
Copy-Item apps/api/.env.example apps/api/.env
Copy-Item apps/web/.env.example apps/web/.env.local
npm run db:up
npm run db:migrate
npm run dev
```

Web em http://localhost:4300. API em http://localhost:4301/v1/health, readiness em /v1/ready e Swagger local em /docs. PostgreSQL local em 127.0.0.1:55432.

| Script                | Função                                                     |
| --------------------- | ---------------------------------------------------------- |
| dev, dev:web, dev:api | Inicia ambas as aplicações ou apenas o workspace escolhido |
| build                 | Compila os workspaces                                      |
| lint, typecheck       | Analisa estilo e tipos                                     |
| format, format:check  | Formata ou valida a formatação                             |
| test                  | Executa testes unitários                                   |
| test:integration      | Exercita API, migrations e PostgreSQL local                |
| test:e2e              | Exercita a navegação no Chromium                           |
| db:up, db:down        | Inicia ou para o PostgreSQL, preservando o volume          |
| db:migrate            | Aplica migrations pendentes                                |

O comando `npm run dev:api` usa a configuração local por omissão. O arranque normal da API usa produção quando `APP_ENV` e `NODE_ENV` estão ausentes. Para hospedagem, defina explicitamente o ambiente e as credenciais do PostgreSQL.

Instale o Chromium com `npx playwright install chromium` antes do E2E. Execute `npm run build` antes de `npm run test:e2e`, que inicia o servidor com o build de produção. Consulte o [backlog](docs/PROJECT-BACKLOG.md), a [arquitetura](docs/architecture/OVERVIEW.md), a [hospedagem](docs/architecture/DEPLOYMENT.md) e o [relatório](docs/sprints/BLOCK-01-REPORT.md).

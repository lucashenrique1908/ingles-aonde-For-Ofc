# Sprint 1

Os critérios abaixo são os registados no repositório. Os resultados consolidados estão no [relatório do Bloco 01](BLOCK-01-REPORT.md).

## EDU-01 · Requisitos

- **Estado** · Verificado por inspeção.
- **Critério** · Visão, escopo e perfis.
- **Evidência** · `docs/architecture/OVERVIEW.md` documenta proposta, limites, aluno e Owner.
- **Validação e limites** · Revisão documental.

## EDU-02 · Stack

- **Estado** · Validado.
- **Critério** · Instalação reproduzível.
- **Evidência** · `package.json`, `package-lock.json`; Node 24, workspaces Next.js, NestJS e pacotes partilhados.
- **Validação e limites** · `npm ci`, `npm ls --depth=0`, `npm audit`.

## EDU-03 · Arquitetura

- **Estado** · Validado.
- **Critério** · Build e funcionamento da API.
- **Evidência** · `apps/api/src/app.ts` define prefixo, liveness, readiness e CORS; `apps/web/src/app` contém o App Router.
- **Validação e limites** · Build, integração e respostas HTTP.

## EDU-04 · Banco de dados

- **Estado** · Validado.
- **Critério** · Migration e schema.
- **Evidência** · `apps/api/src/database.ts` regista a migration `PlatformSettings1780000000000` e desativa a sincronização automática.
- **Validação e limites** · Migração e readiness com PostgreSQL.

## EDU-05 · GitHub

- **Estado** · Verificado por inspeção.
- **Critério** · Branch, remote e revisão.
- **Evidência** · `docs/architecture/GIT.md`, branch `feature/sprints-01-03`, remote `origin` no GitHub.
- **Validação e limites** · Revisão remota prevista na validação independente.

## EDU-06 · Backlog e sprints

- **Estado** · Verificado por inspeção.
- **Critério** · 25 tarefas e 16 sprints.
- **Evidência** · `docs/PROJECT-BACKLOG.md` mapeia as 16 sprints; esta revisão individual detalha EDU-01 a EDU-25.
- **Validação e limites** · Revisão documental.

## EDU-07 · Ambientes

- **Estado** · Validado.
- **Critério** · Compose e ambiente PostgreSQL.
- **Evidência** · `docker-compose.yml` fixa projeto `education-platform`, PostgreSQL 17 e bind local `127.0.0.1:55432`; `apps/api/src/env.ts` exige configuração hospedada em produção.
- **Validação e limites** · Compose, integração e regressão unitária para produção sem APP_ENV.

## EDU-08 · Flags

- **Estado** · Validado.
- **Critério** · Nega funcionalidades planeadas.
- **Evidência** · `packages/config/src/flags.ts`; testes de flags e E2E para rotas privadas ausentes.
- **Validação e limites** · Vitest e Playwright.

## EDU-09 · CI

- **Estado** · Configuração verificada.
- **Critério** · Pipeline completo.
- **Evidência** · `.github/workflows/ci.yml` usa Node 24, Compose com healthcheck, migrations antes da integração e Chromium antes do Playwright.
- **Validação e limites** · Revisão do YAML; execução no GitHub pendente.

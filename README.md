Inglês Aonde For OFC

Plataforma educacional desenvolvida para o ensino de inglês online, com o objetivo de centralizar cursos, aulas, avaliações, acompanhamento do progresso dos alunos e gestão de assinaturas.

O projeto conta com uma arquitetura independente, permitindo que o professor gerencie os conteúdos, alunos e atividades através de um painel administrativo próprio.

## Tecnologias

- Next.js
- React
- TypeScript
- Tailwind CSS
- NestJS
- PostgreSQL
- TypeORM
- Docker
- npm Workspaces
- Vitest
- Playwright
- GitHub Actions

## Funcionalidades previstas

- Cursos e aulas online.
- Área exclusiva do aluno.
- Painel administrativo do professor.
- Avaliações e correções com inteligência artificial.
- Acompanhamento do progresso individual.
- Assinaturas e pagamentos através do Stripe.
- Integração com YouTube e TikTok.
- Aulas ao vivo.
- Comunicação entre professor e alunos.
- Suporte aos idiomas português e inglês.

## Arquitetura

O projeto utiliza uma estrutura monorepo, com frontend, backend e pacotes compartilhados.

- `apps/web` — aplicação frontend.
- `apps/api` — aplicação backend.
- `packages/config` — configurações compartilhadas.
- `packages/shared` — recursos compartilhados.
- `docs` — documentação técnica.
- `e2e` — testes de ponta a ponta.

## Estado do projeto

Em desenvolvimento.

O projeto está organizado em 16 sprints, distribuídas em 6 blocos de desenvolvimento.

- [x] Bloco 01 — Sprints 1 a 3: estrutura inicial e site público.
- [ ] Bloco 02 — Sprints 4 a 6: autenticação, cursos e aprendizagem.
- [ ] Bloco 03 — Sprints 7 a 9: avaliações, inteligência artificial e pagamentos.
- [ ] Bloco 04 — Sprints 10 a 12: área do aluno, comunicação e integrações.
- [ ] Bloco 05 — Sprints 13 a 15: administração, internacionalização e segurança.
- [ ] Bloco 06 — Sprint 16: produção e lançamento.

## Desenvolvimento

A branch `develop` é utilizada para integração e desenvolvimento contínuo. A branch `main` é reservada para produção.

A identidade visual e o nome da plataforma são configuráveis, permitindo futuras alterações de marca sem comprometer a arquitetura do projeto.

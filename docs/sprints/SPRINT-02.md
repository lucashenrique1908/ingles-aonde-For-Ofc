# Sprint 2

Os critérios abaixo são os registados no repositório. Os resultados consolidados estão no [relatório do Bloco 01](BLOCK-01-REPORT.md).

## EDU-10 · Marca

- **Estado** · Validado.
- **Critério** · Marca centralizada.
- **Evidência** · `packages/config/src/brand.ts` e `docs/architecture/BRANDING.md`; marca provisória e canais institucionais centralizados.
- **Validação e limites** · Testes de marca; ativos institucionais definitivos pendentes.

## EDU-11 · Design System

- **Estado** · Validado.
- **Critério** · Tokens e estados.
- **Evidência** · `apps/web/src/styles/tokens.css` e `apps/web/src/app/globals.css` definem cores, tipografia, foco e movimento.
- **Validação e limites** · Revisão dos estilos e testes de layout.

## EDU-12 · Componentes

- **Estado** · Validado.
- **Critério** · Interação semântica.
- **Evidência** · `apps/web/src/components/ui.tsx`, `tabs.tsx` e `ui.test.tsx`; controlos partilhados, estados e semântica.
- **Validação e limites** · Vitest e fluxos Playwright.

## EDU-13 · Responsividade

- **Estado** · Validado.
- **Critério** · Cinco larguras e teclado.
- **Evidência** · `e2e/public.spec.ts` cobre 320, 390, 768, 1280 e 1920 px, link de salto, menu compacto e overflow.
- **Validação e limites** · Playwright.

## EDU-14 · Wireframes públicos

- **Estado** · Verificado por inspeção.
- **Critério** · Estruturas públicas.
- **Evidência** · `docs/architecture/PROTOTYPES.md` descreve ordem, ações, estados e percurso público.
- **Validação e limites** · Revisão documental.

## EDU-15 · Wireframes do aluno

- **Estado** · Verificado por inspeção.
- **Critério** · Nove fluxos do aluno.
- **Evidência** · `docs/architecture/PROTOTYPES.md` detalha dashboard, cursos, player, progresso, avaliações, calendário, notificações, perfil e assinatura.
- **Validação e limites** · Artefacto documental.

## EDU-16 · Wireframes do Owner

- **Estado** · Verificado por inspeção.
- **Critério** · Nove fluxos do Owner.
- **Evidência** · `docs/architecture/PROTOTYPES.md` detalha dashboard, cursos, aulas, alunos, avaliações, finanças, pagamentos manuais, relatórios e configurações.
- **Validação e limites** · Artefacto documental.

## EDU-17 · Movimento

- **Estado** · Verificado por inspeção.
- **Critério** · Movimento reduzido.
- **Evidência** · `apps/web/src/app/globals.css` contém media query `prefers-reduced-motion` e transições.
- **Validação e limites** · Revisão do CSS.

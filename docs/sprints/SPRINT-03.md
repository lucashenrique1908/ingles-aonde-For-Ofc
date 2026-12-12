# Sprint 3

Os critérios abaixo são os registados no repositório. Os resultados consolidados estão no [relatório do Bloco 01](BLOCK-01-REPORT.md).

## EDU-18 · Homepage

- **Estado** · Validado.
- **Critério** · Proposta e navegação bilingues.
- **Evidência** · `apps/web/src/app/[locale]/page.tsx`, dicionários e seletor de idioma.
- **Validação e limites** · Playwright cobre navegação, idioma e persistência.

## EDU-19 · Professor

- **Estado** · Verificado por inspeção.
- **Critério** · Placeholder e conteúdo centralizado.
- **Evidência** · `apps/web/src/app/[locale]/[...segments]/page.tsx` e `apps/web/src/content/messages.ts`.
- **Validação e limites** · Conteúdo e fotografia provisórios.

## EDU-20 · Catálogo

- **Estado** · Validado.
- **Critério** · Pesquisa e filtros.
- **Evidência** · `apps/web/src/features/catalog.tsx` combina pesquisa, nível e categoria.
- **Validação e limites** · Vitest e Playwright cobrem filtragem e lista vazia.

## EDU-21 · Detalhes

- **Estado** · Validado.
- **Critério** · Slugs e páginas ausentes.
- **Evidência** · `apps/web/src/content/courses.ts` e rota localizada tratam curso conhecido e desconhecido.
- **Validação e limites** · Vitest e Playwright.

## EDU-22 · Assinatura

- **Estado** · Validado.
- **Critério** · Oferta mensal demonstrativa.
- **Evidência** · `apps/web/src/components/editorial.tsx` e página localizada exibem a oferta mensal.
- **Validação e limites** · Playwright verifica conteúdo mensal e ausência de checkout.

## EDU-23 · Depoimentos

- **Estado** · Verificado por inspeção.
- **Critério** · Card sem testemunhos simulados.
- **Evidência** · `apps/web/src/components/editorial.tsx` indica estado editorial sem testemunhos inventados.
- **Validação e limites** · Revisão do componente.

## EDU-24 · Contactos e FAQ

- **Estado** · Validado.
- **Critério** · Validação sem envio, FAQ e termos.
- **Evidência** · `apps/web/src/features/contact-form.tsx`, `contact-validation.ts` e rotas editoriais localizadas.
- **Validação e limites** · Vitest e Playwright cobrem validação, foco e FAQ.

## EDU-25 · SEO e acessibilidade

- **Estado** · Validado.
- **Critério** · SEO, idioma, teclado e noindex.
- **Evidência** · `apps/web/src/config/metadata.ts`, `robots.ts`, `sitemap.ts`, `next.config.ts` e `e2e/public.spec.ts`.
- **Validação e limites** · Build e Playwright; revisão independente de acessibilidade pendente.

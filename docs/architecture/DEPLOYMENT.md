# Hospedagem

1. Neon. Criar bancos isolados por ambiente. Configurar URL direta com TLS e credenciais próprias para release. Aplicar migrations antes de disponibilizar tráfego e verificar backups.
2. Render. Criar serviço Node 24 a partir de `develop`. Usar `npm ci && npm run build -w api` e `npm run start -w api`. Configurar `APP_ENV=demo`, `DATABASE_URL`, `CORS_ORIGINS` e a porta do serviço. Usar `/v1/ready` para verificar dependências e `/v1/health` para liveness.
3. Vercel. Selecionar Next.js e diretório `apps/web`. Permitir que o build leia os workspaces externos. Configurar `SITE_ENV=demo` e `API_URL`. Manter previews sem indexação.
4. Vincular deploy de demonstração a `develop` após aprovação externa. Reservar `main` para lançamento. Produção requer URL HTTPS real e configuração explícita de indexação.

# Segurança

A API valida ambiente, limita CORS por origem, usa Helmet e filtra respostas de erro. Swagger é local. Readiness verifica conectividade e presença do schema inicial. Segredos ficam no gestor da hospedagem ou no .env local ignorado. O site público envia cabeçalhos de segurança e ambientes de demonstração são noindex.

Fases futuras devem definir sessões, rate limiting, autorização por objeto, retenção, respostas a pedidos RGPD, auditoria, backups, gestão de consentimento e rotação de chaves. A validação legal precede publicação comercial.

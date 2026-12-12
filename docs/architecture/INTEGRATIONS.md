# Integrações

Os contratos em `packages/shared/src/integrations.ts` descrevem cancelamento, correlação e erros tipados. Implementar adaptadores no servidor após aprovação dos provedores.

| Serviço      | Contrato futuro                                                                            |
| ------------ | ------------------------------------------------------------------------------------------ |
| Stripe       | Checkout idempotente, webhook assinado, conciliação e estados da assinatura.               |
| Bunny Stream | Autorização com assinatura válida e emissão de URL temporária.                             |
| Resend       | Envio transacional com opt-in aplicável, domínio verificado e controlo de repetição.       |
| OpenAI       | Avaliação estruturada com minimização de dados, consentimento e revisão pelo professor.    |
| YouTube      | Leitura incremental de conteúdo autorizado, incluindo Shorts, respeitando quotas.          |
| TikTok       | Leitura ou incorporação conforme as permissões oficiais concedidas e revisão de aplicação. |

A operação local usa apenas PostgreSQL e não depende dos adaptadores.

# Banco de dados

A migration inicial cria `platform_setting` com chave técnica validada, JSONB e instante em UTC. A tabela fica sem dados iniciais. `synchronize` fica desativado. Execute `npm run db:migrate` com conexão direta e credenciais de migração. Em produção, execute uma instância de migração por release.

| Domínio      | Entidades e relações propostas                                                                                                                                                     |
| ------------ | ---------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| Identidade   | User tem UserProfile 1:1 e atribuições de Role. E-mail normalizado único. Owner é singular.                                                                                        |
| Catálogo     | Course pertence a Category e Level e tem CourseModule ordenado. CourseModule tem Lesson ordenada e Lesson tem LessonResource. Slug do Course único.                                |
| Acesso       | Enrollment liga User e Course de forma única. LessonProgress liga Enrollment e Lesson, com consistência de curso.                                                                  |
| Avaliação    | Assessment tem Question e QuestionOption. AssessmentAttempt pertence ao aluno, AssessmentAnswer associa tentativa e questão, AssessmentReview regista autoria e revisão de nota.   |
| Financeiro   | Subscription pertence a User. Payment refere Subscription. ManualPayment regista origem e autor do lançamento. Identificadores externos e chaves de idempotência devem ser únicos. |
| Comunicação  | Notification pertence a User. Conversation tem participantes e Message. Discussion associa threads e autores aos recursos autorizados.                                             |
| Certificação | Certificate associa conclusão elegível, curso e aluno com identificador verificável.                                                                                               |
| Integrações  | SocialIntegration guarda referência a segredo externo. SocialContent e LiveStream guardam identificadores e proveniência.                                                          |
| Plataforma   | PlatformSetting guarda configuração técnica. AuditLog guarda ator, ação, objeto, timestamp e correlação, com retenção controlada.                                                  |

Usar UUID em entidades de domínio, `timestamptz` para instantes, unidades mínimas inteiras e código ISO 4217 para moedas. Indexar FKs usadas em consultas, unicidade de provedores e listagens por ator e data. Restringir cascatas sobre finanças e auditoria. Dados pessoais e segredos ficam fora dos payloads de auditoria.

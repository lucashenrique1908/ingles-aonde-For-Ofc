import type { Locale, Page } from "../config/routes";
const pt = {
  skip: "Saltar para o conteúdo",
  menu: "Menu",
  language: "English",
  demo: "Conteúdo de demonstração",
  pages: {
    home: "Início",
    teacher: "Professor",
    courses: "Cursos",
    plan: "Assinatura",
    free: "Conteúdos gratuitos",
    faq: "Perguntas frequentes",
    contact: "Contactos",
    privacy: "Privacidade",
    terms: "Termos de utilização",
    legal: "Informações legais",
  } satisfies Record<Page, string>,
  hero: "Inglês para a vida real.",
  lead: "Aprende ao teu ritmo e pratica para as conversas que queres ter.",
  explore: "Explorar cursos",
  seeCourse: "Ver curso",
  lesson: "Uma expressão para hoje",
  phrase: "Could you say that again?",
  translation: "Podes repetir?",
  benefits: [
    "Fala com mais confiança",
    "Pratica em situações reais",
    "Organiza o estudo ao teu ritmo",
  ],
  method: "Da teoria à conversa",
  methodCopy:
    "Cada percurso proposto combina vocabulário em contexto, prática guiada e revisão.",
  teacherCopy: "A apresentação do professor está em preparação.",
  teacherPhoto: "Fotografia do professor pendente",
  bio: "Biografia",
  experience: "Experiência",
  education: "Formação",
  pending: "Informação a confirmar.",
  goals: "Objetivos",
  modules: "Programa",
  requirements: "Requisitos",
  planCopy:
    "Proposta de assinatura mensal em preparação. Preço, disponibilidade e condições serão anunciados após aprovação.",
  planBenefits: [
    "Acesso aos cursos abrangidos",
    "Desbloqueio progressivo",
    "Materiais complementares",
    "Avaliações de aprendizagem",
  ],
  renew: "Renovação",
  renewCopy:
    "A proposta prevê renovação mensal. As condições, cancelamento e datas serão confirmados antes da abertura.",
  start: "Dá o primeiro passo",
  search: "Pesquisar cursos",
  level: "Nível",
  category: "Categoria",
  all: "Todos",
  categories: { daily: "Dia a dia", travel: "Viagens", work: "Trabalho" },
  empty: "Nenhum curso corresponde aos filtros.",
  freeTitle: "Inglês em pequenas doses",
  freeCopy:
    "Pratica a expressão “Could you say that again?” quando precisares de ouvir algo outra vez.",
  contactCopy:
    "O envio de mensagens está temporariamente indisponível. Podes validar os campos neste formulário de demonstração.",
  fields: ["Nome", "E-mail", "Assunto", "Mensagem"],
  validate: "Validar campos",
  valid: "Os campos estão válidos. A mensagem não foi enviada.",
  invalid: "Revê os campos assinalados.",
  legalCopy:
    "Página em preparação. O texto legal será disponibilizado após revisão.",
  faqItems: [
    {
      question: "Já posso subscrever?",
      answer:
        "A assinatura ainda está em preparação. O preço e as condições serão comunicados antes da abertura.",
    },
    {
      question: "Os cursos do catálogo são definitivos?",
      answer:
        "O catálogo apresenta exemplos para demonstração e será revisto pelo professor.",
    },
    {
      question: "Posso aprender ao meu ritmo?",
      answer:
        "Os percursos propostos incluem prática autónoma e desbloqueio progressivo.",
    },
  ],
};
const en: typeof pt = {
  skip: "Skip to content",
  menu: "Menu",
  language: "Português",
  demo: "Demonstration content",
  pages: {
    home: "Home",
    teacher: "Teacher",
    courses: "Courses",
    plan: "Membership",
    free: "Free resources",
    faq: "Frequently asked questions",
    contact: "Contact",
    privacy: "Privacy",
    terms: "Terms of use",
    legal: "Legal information",
  },
  hero: "English for real life.",
  lead: "Learn at your own pace and practise for the conversations you want to have.",
  explore: "Explore courses",
  seeCourse: "View course",
  lesson: "A phrase for today",
  phrase: "Could you say that again?",
  translation: "Use this when you need someone to repeat something.",
  benefits: [
    "Speak more confidently",
    "Practise real-life situations",
    "Make time to study at your own pace",
  ],
  method: "From theory to conversation",
  methodCopy:
    "Each proposed pathway combines vocabulary in context, guided practice and review.",
  teacherCopy: "The teacher’s introduction is being prepared.",
  teacherPhoto: "Teacher photo pending",
  bio: "Biography",
  experience: "Experience",
  education: "Education",
  pending: "Information to be confirmed.",
  goals: "Objectives",
  modules: "Syllabus",
  requirements: "Requirements",
  planCopy:
    "Monthly membership proposal in preparation. Pricing, availability and terms will be announced after approval.",
  planBenefits: [
    "Access to included courses",
    "Progressive unlocking",
    "Supplementary materials",
    "Learning assessments",
  ],
  renew: "Renewal",
  renewCopy:
    "The proposal includes monthly renewal. Terms, cancellation and billing dates will be confirmed before launch.",
  start: "Take the first step",
  search: "Search courses",
  level: "Level",
  category: "Category",
  all: "All",
  categories: { daily: "Everyday", travel: "Travel", work: "Work" },
  empty: "No courses match your filters.",
  freeTitle: "English in small doses",
  freeCopy:
    "Practise saying “Could you say that again?” when you need to hear something one more time.",
  contactCopy:
    "Sending is temporarily unavailable. You can validate the fields in this demo form.",
  fields: ["Name", "Email", "Subject", "Message"],
  validate: "Validate fields",
  valid: "The fields are valid. Your message was not sent.",
  invalid: "Check the highlighted fields.",
  legalCopy:
    "This page is being prepared. Legal text will be published after review.",
  faqItems: [
    {
      question: "Can I subscribe now?",
      answer:
        "Membership is still in preparation. Pricing and terms will be shared before it opens.",
    },
    {
      question: "Is this the final course catalogue?",
      answer:
        "The catalogue shows examples for demonstration and will be reviewed by the teacher.",
    },
    {
      question: "Can I learn at my own pace?",
      answer:
        "The proposed pathways include independent practice and progressive unlocking.",
    },
  ],
};
export const messages: Record<Locale, typeof pt> = { pt, en };

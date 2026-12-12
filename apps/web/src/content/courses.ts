import type { Locale } from "../config/routes";
type Translation = {
  title: string;
  summary: string;
  goals: string[];
  modules: string[];
  requirements: string;
};
type Course = {
  slug: string;
  level: "A1" | "A2" | "B1";
  category: "daily" | "work" | "travel";
  pt: Translation;
  en: Translation;
};
export const courses: readonly Course[] = [
  {
    slug: "primeiros-passos",
    level: "A1",
    category: "daily",
    pt: {
      title: "Inglês do zero",
      summary: "Expressões essenciais para começares a falar no dia a dia.",
      goals: ["Apresentar-te", "Fazer perguntas simples"],
      modules: ["Cumprimentos e apresentações", "Rotinas e perguntas"],
      requirements: "Sem conhecimentos prévios.",
    },
    en: {
      title: "English from scratch",
      summary:
        "Essential expressions to start speaking in everyday situations.",
      goals: ["Introduce yourself", "Ask simple questions"],
      modules: ["Greetings and introductions", "Routines and questions"],
      requirements: "No prior knowledge required.",
    },
  },
  {
    slug: "ingles-em-viagem",
    level: "A2",
    category: "travel",
    pt: {
      title: "Inglês em viagem",
      summary: "Pratica conversas de aeroporto, hotel e restaurante.",
      goals: ["Pedir indicações", "Confirmar reservas"],
      modules: ["Chegada e transportes", "Hotel e refeições"],
      requirements: "Conhecimentos elementares de inglês.",
    },
    en: {
      title: "English for travel",
      summary: "Practise speaking at airports, hotels and restaurants.",
      goals: ["Ask for directions", "Confirm bookings"],
      modules: ["Arrival and transport", "Hotels and meals"],
      requirements: "Elementary English.",
    },
  },
  {
    slug: "ingles-no-trabalho",
    level: "B1",
    category: "work",
    pt: {
      title: "Inglês no trabalho",
      summary:
        "Ganha prática com mensagens, reuniões e conversas profissionais.",
      goals: ["Escrever mensagens claras", "Participar em reuniões"],
      modules: ["E-mails e pedidos", "Reuniões e próximos passos"],
      requirements: "Nível intermédio de inglês.",
    },
    en: {
      title: "English at work",
      summary:
        "Get practice with professional messages, meetings and conversations.",
      goals: ["Write clear messages", "Take part in meetings"],
      modules: ["Emails and requests", "Meetings and next steps"],
      requirements: "Intermediate English.",
    },
  },
];
function normalize(value: string) {
  return value
    .normalize("NFD")
    .replace(/\p{Diacritic}/gu, "")
    .toLowerCase()
    .trim();
}
export function findCourses(
  locale: Locale,
  query: string,
  level: string,
  category: string,
) {
  return courses.filter(
    (course) =>
      (!level || level === course.level) &&
      (!category || category === course.category) &&
      normalize(course[locale].title + " " + course[locale].summary).includes(
        normalize(query),
      ),
  );
}

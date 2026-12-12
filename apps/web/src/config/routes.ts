export const locales = ["pt", "en"] as const;
export type Locale = (typeof locales)[number];
export const paths = {
  home: "",
  teacher: "sobre",
  courses: "cursos",
  plan: "assinatura",
  free: "conteudos-gratuitos",
  faq: "faq",
  contact: "contactos",
  privacy: "privacidade",
  terms: "termos",
  legal: "legal",
} as const;
export type Page = keyof typeof paths;
export function isLocale(value: string): value is Locale {
  return value === "pt" || value === "en";
}
export function pageUrl(locale: Locale, page: Page, slug?: string) {
  return (
    "/" +
    locale +
    (paths[page] ? "/" + paths[page] : "") +
    (slug ? "/" + encodeURIComponent(slug) : "")
  );
}
export function initialLocale(header: string | null): Locale {
  const choices = (header ?? "")
    .split(",")
    .map((entry) => {
      const [language, quality] = entry.trim().toLowerCase().split(";");
      return {
        locale: language.split("-")[0],
        quality: quality ? Number(quality.trim().replace(/^q=/, "")) : 1,
      };
    })
    .sort((a, b) => b.quality - a.quality);
  const match = choices.find(
    (choice) => choice.quality > 0 && isLocale(choice.locale),
  );
  return match?.locale === "en" ? "en" : "pt";
}

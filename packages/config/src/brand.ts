type Localized = Readonly<Record<"pt" | "en", string>>;
type Brand = {
  fullName: string;
  shortName: string;
  commercialName: string;
  slogan: Localized;
  description: Localized;
  logo: { primary: string | null; alternate: string | null; favicon: string };
  contact: {
    email: string | null;
    phone: string | null;
    whatsapp: string | null;
    social: { label: string; url: string }[];
  };
  seo: { openGraphImage: string | null };
  institution: {
    teacherName: string | null;
    biography: Localized | null;
    portrait: string | null;
    experience: Localized | null;
    education: Localized | null;
  };
  legal: { entityName: string | null };
  appearance: { theme: "light" | "dark" };
};
export const brand: Brand = {
  fullName: "Inglês Aonde For OFC",
  shortName: "IAF",
  commercialName: "Inglês Aonde For",
  slogan: { pt: "Leva o inglês contigo.", en: "Take English with you." },
  description: {
    pt: "Uma plataforma de ensino de inglês para aprender e praticar ao teu ritmo.",
    en: "An English learning platform for studying and practising at your own pace.",
  },
  logo: { primary: null, alternate: null, favicon: "/mark.svg" },
  contact: { email: null, phone: null, whatsapp: null, social: [] },
  seo: { openGraphImage: null },
  institution: {
    teacherName: null,
    biography: null,
    portrait: null,
    experience: null,
    education: null,
  },
  legal: { entityName: null },
  appearance: { theme: "light" },
};

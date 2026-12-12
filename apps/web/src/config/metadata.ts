import type { Metadata } from "next";
import { brand } from "@platform/config/brand";
import { webEnvironment } from "./env";
import type { Locale } from "./routes";
export function metadata(
  locale: Locale,
  title: string,
  path: string,
  description = brand.description[locale],
): Metadata {
  const { siteUrl, indexable } = webEnvironment();
  return {
    title: `${title} | ${brand.fullName}`,
    description,
    icons: { icon: brand.logo.favicon },
    robots: { index: indexable, follow: indexable },
    ...(siteUrl
      ? {
          metadataBase: new URL(siteUrl),
          alternates: {
            canonical: path,
            languages: {
              pt: path.replace(/^\/(pt|en)/, "/pt"),
              en: path.replace(/^\/(pt|en)/, "/en"),
            },
          },
        }
      : {}),
    openGraph: {
      title,
      description,
      siteName: brand.fullName,
      locale: locale === "pt" ? "pt_PT" : "en_GB",
      type: "website",
      ...(siteUrl ? { url: path } : {}),
      ...(brand.seo.openGraphImage
        ? { images: [brand.seo.openGraphImage] }
        : {}),
    },
  };
}

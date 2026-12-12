import type { MetadataRoute } from "next";
import { webEnvironment } from "../config/env";
import { locales, pageUrl, paths, type Page } from "../config/routes";
import { courses } from "../content/courses";
export default function sitemap(): MetadataRoute.Sitemap {
  const { indexable, siteUrl } = webEnvironment();
  if (!indexable) return [];
  return locales.flatMap((locale) =>
    [
      ...(Object.keys(paths) as Page[]).map((page) => pageUrl(locale, page)),
      ...courses.map((course) => pageUrl(locale, "courses", course.slug)),
    ].map((path) => ({ url: siteUrl + path })),
  );
}

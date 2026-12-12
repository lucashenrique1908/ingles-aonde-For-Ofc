import type { MetadataRoute } from "next";
import { webEnvironment } from "../config/env";
export default function robots(): MetadataRoute.Robots {
  const { indexable, siteUrl } = webEnvironment();
  return indexable
    ? {
        rules: { userAgent: "*", allow: "/" },
        sitemap: siteUrl + "/sitemap.xml",
      }
    : { rules: { userAgent: "*", disallow: "/" } };
}

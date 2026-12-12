import type { ReactNode } from "react";
import { headers } from "next/headers";
import { brand } from "@platform/config/brand";
import "./globals.css";
export default async function Layout({ children }: { children: ReactNode }) {
  const locale = (await headers()).get("x-site-locale") === "en" ? "en" : "pt";
  return (
    <html lang={locale} data-theme={brand.appearance.theme}>
      <body>{children}</body>
    </html>
  );
}

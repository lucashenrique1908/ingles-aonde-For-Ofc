"use client";
import { usePathname, useSearchParams } from "next/navigation";
import type { Locale } from "../config/routes";
export function LanguageSwitcher({
  locale,
  label,
}: {
  locale: Locale;
  label: string;
}) {
  const alternate = locale === "pt" ? "en" : "pt";
  const path = usePathname().replace(/^\/(pt|en)(?=\/|$)/, "/" + alternate);
  const query = useSearchParams().toString();
  return (
    <a
      className="language"
      href={path + (query ? "?" + query : "")}
      lang={alternate}
      hrefLang={alternate}
      onClick={() => {
        document.cookie =
          "locale=" +
          alternate +
          "; Path=/; Max-Age=31536000; SameSite=Lax" +
          (location.protocol === "https:" ? "; Secure" : "");
      }}
    >
      {label}
    </a>
  );
}

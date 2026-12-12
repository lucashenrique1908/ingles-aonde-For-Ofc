import Link from "next/link";
import { Suspense, type ReactNode } from "react";
import { notFound } from "next/navigation";
import { brand } from "@platform/config/brand";
import { isLocale, pageUrl, type Page } from "../../config/routes";
import { messages } from "../../content/messages";
import { Logo } from "../../components/editorial";
import { LanguageSwitcher } from "../../components/language-switcher";
import { Container, Dropdown } from "../../components/ui";
const primary: Page[] = [
  "teacher",
  "courses",
  "free",
  "plan",
  "faq",
  "contact",
];
const legal: Page[] = ["privacy", "terms", "legal"];
export default async function LocaleLayout({
  params,
  children,
}: {
  params: Promise<{ locale: string }>;
  children: ReactNode;
}) {
  const { locale } = await params;
  if (!isLocale(locale)) notFound();
  const t = messages[locale];
  const links = (pages: Page[]) =>
    pages.map((page) => (
      <Link key={page} href={pageUrl(locale, page)}>
        {t.pages[page]}
      </Link>
    ));
  return (
    <>
      <a className="skip button" href="#content">
        {t.skip}
      </a>
      <header className="site-header">
        <Container className="header-row">
          <Logo href={pageUrl(locale, "home")} />
          <nav className="nav desktop-menu" aria-label={t.menu}>
            {links(primary)}
          </nav>
          <Dropdown className="mobile-menu">
            <summary>{t.menu}</summary>
            <nav className="nav" aria-label={t.menu}>
              {links(primary)}
            </nav>
          </Dropdown>
          <Suspense fallback={null}>
            <LanguageSwitcher locale={locale} label={t.language} />
          </Suspense>
        </Container>
      </header>
      <main id="content" tabIndex={-1}>
        {children}
      </main>
      <footer className="site-footer">
        <Container className="footer-row">
          <span>{brand.fullName}</span>
          <nav className="nav" aria-label={t.pages.legal}>
            {links(legal)}
          </nav>
        </Container>
      </footer>
    </>
  );
}

import { Suspense } from "react";
import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import { brand } from "@platform/config/brand";
import { isLocale, pageUrl, paths, type Page } from "../../../config/routes";
import { metadata } from "../../../config/metadata";
import { messages } from "../../../content/messages";
import { courses } from "../../../content/courses";
import {
  Accordion,
  Badge,
  Container,
  Section,
  Skeleton,
} from "../../../components/ui";
import { PricingCard, VideoCard } from "../../../components/editorial";
import { Catalog } from "../../../features/catalog";
import { ContactForm } from "../../../features/contact-form";
type Props = { params: Promise<{ locale: string; segments: string[] }> };
async function resolve(params: Props["params"]) {
  const { locale, segments } = await params;
  if (!isLocale(locale) || segments.length > 2) notFound();
  const page = (Object.keys(paths) as Page[]).find(
    (page) => paths[page] === segments[0],
  );
  if (!page || (segments.length === 2 && page !== "courses")) notFound();
  const course = segments[1]
    ? courses.find((course) => course.slug === segments[1])
    : undefined;
  if (segments.length === 2 && !course) notFound();
  return { locale, page, course, t: messages[locale] };
}
export async function generateMetadata({ params }: Props) {
  const { locale, page, course, t } = await resolve(params);
  return metadata(
    locale,
    course?.[locale].title ?? t.pages[page],
    pageUrl(locale, page, course?.slug),
    course?.[locale].summary,
  );
}
export default async function PublicPage({ params }: Props) {
  const { locale, page, course, t } = await resolve(params);
  const teacher = brand.institution;
  return (
    <Section>
      <Container className="prose">
        <h1>{course?.[locale].title ?? t.pages[page]}</h1>
        {course ? (
          <>
            <Badge>{course.level}</Badge>
            <p>{t.demo}</p>
            <p>{course[locale].summary}</p>
            <h2>{t.goals}</h2>
            <ul>
              {course[locale].goals.map((goal) => (
                <li key={goal}>{goal}</li>
              ))}
            </ul>
            <h2>{t.modules}</h2>
            <ol className="list-decimal pl-6">
              {course[locale].modules.map((module) => (
                <li key={module}>{module}</li>
              ))}
            </ol>
            <h2>{t.requirements}</h2>
            <p>{course[locale].requirements}</p>
            <h2>{t.pages.teacher}</h2>
            <p>{teacher.teacherName ?? t.teacherCopy}</p>
            <Link className="button" href={pageUrl(locale, "plan")}>
              {t.pages.plan}
            </Link>
          </>
        ) : page === "courses" ? (
          <>
            <p>{t.demo}</p>
            <Suspense
              fallback={
                <div aria-busy="true">
                  <Skeleton />
                </div>
              }
            >
              <Catalog locale={locale} />
            </Suspense>
          </>
        ) : page === "teacher" ? (
          <div className="split">
            <div className="notice">
              {teacher.portrait ? (
                <Image
                  src={teacher.portrait}
                  width={480}
                  height={600}
                  alt={teacher.teacherName ?? t.pages.teacher}
                />
              ) : (
                t.teacherPhoto
              )}
            </div>
            <div>
              <h2>{teacher.teacherName ?? t.bio}</h2>
              <p>{teacher.biography?.[locale] ?? t.teacherCopy}</p>
              <h3>{t.experience}</h3>
              <p>{teacher.experience?.[locale] ?? t.pending}</p>
              <h3>{t.education}</h3>
              <p>{teacher.education?.[locale] ?? t.pending}</p>
              <h3>{t.method}</h3>
              <p>{t.methodCopy}</p>
              <ul>
                {t.benefits.map((item) => (
                  <li key={item}>{item}</li>
                ))}
              </ul>
              {brand.contact.social.map((item) => (
                <p key={item.url}>
                  <a href={item.url}>{item.label}</a>
                </p>
              ))}
              <Link className="button" href={pageUrl(locale, "courses")}>
                {t.explore}
              </Link>
            </div>
          </div>
        ) : page === "plan" ? (
          <>
            <PricingCard
              title={
                locale === "pt" ? "Assinatura mensal" : "Monthly membership"
              }
              description={t.planCopy}
              benefits={t.planBenefits}
              href={pageUrl(locale, "courses")}
              action={t.explore}
            />
            <h2>{t.renew}</h2>
            <p>{t.renewCopy}</p>
            <h2>{t.pages.faq}</h2>
            <Accordion items={t.faqItems.slice(0, 1)} />
          </>
        ) : page === "free" ? (
          <VideoCard
            title={t.freeTitle}
            description={t.freeCopy}
            action={t.pages.free}
          />
        ) : page === "faq" ? (
          <Accordion items={t.faqItems} />
        ) : page === "contact" ? (
          <>
            <p>{t.contactCopy}</p>
            {brand.contact.email && (
              <p>
                <a href={"mailto:" + brand.contact.email}>
                  {brand.contact.email}
                </a>
              </p>
            )}
            <ContactForm locale={locale} />
          </>
        ) : (
          <p>{t.legalCopy}</p>
        )}
      </Container>
    </Section>
  );
}

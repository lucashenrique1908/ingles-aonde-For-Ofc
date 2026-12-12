import Link from "next/link";
import { notFound } from "next/navigation";
import { brand } from "@platform/config/brand";
import { metadata } from "../../config/metadata";
import { isLocale, pageUrl } from "../../config/routes";
import { messages } from "../../content/messages";
import { courses } from "../../content/courses";
import {
  Accordion,
  Container,
  Section,
  SectionHeading,
} from "../../components/ui";
import { CourseCard, PricingCard } from "../../components/editorial";
type Props = { params: Promise<{ locale: string }> };
export async function generateMetadata({ params }: Props) {
  const { locale } = await params;
  if (!isLocale(locale)) notFound();
  return metadata(locale, messages[locale].pages.home, pageUrl(locale, "home"));
}
export default async function Home({ params }: Props) {
  const { locale } = await params;
  if (!isLocale(locale)) notFound();
  const t = messages[locale];
  return (
    <>
      <Section className="hero">
        <Container className="hero-grid">
          <div>
            <p className="kicker">{brand.slogan[locale]}</p>
            <h1>{t.hero}</h1>
            <p>{t.lead}</p>
            <Link className="button" href={pageUrl(locale, "courses")}>
              {t.explore}
            </Link>
          </div>
          <aside className="hero-note">
            <p className="kicker">{t.lesson}</p>
            <h2 lang="en">{t.phrase}</h2>
            <p>{t.translation}</p>
          </aside>
        </Container>
      </Section>
      <Container>
        <Section className="split">
          <div>
            <h2>{t.method}</h2>
            <p>{t.methodCopy}</p>
          </div>
          <ul>
            {t.benefits.map((benefit) => (
              <li className="notice" key={benefit}>
                {benefit}
              </li>
            ))}
          </ul>
        </Section>
        <Section>
          <SectionHeading title={t.pages.courses} description={t.demo} />
          <div className="grid-cards">
            {courses.map((course) => (
              <CourseCard
                key={course.slug}
                {...course[locale]}
                level={course.level}
                href={pageUrl(locale, "courses", course.slug)}
                action={t.seeCourse}
              />
            ))}
          </div>
        </Section>
        <Section className="split">
          <div>
            <h2>{brand.institution.teacherName ?? t.pages.teacher}</h2>
            <p>{brand.institution.biography?.[locale] ?? t.teacherCopy}</p>
            <Link className="text-link" href={pageUrl(locale, "teacher")}>
              {t.pages.teacher}
            </Link>
          </div>
          <div>
            <h2>{t.freeTitle}</h2>
            <p>{t.freeCopy}</p>
            <Link className="text-link" href={pageUrl(locale, "free")}>
              {t.pages.free}
            </Link>
          </div>
        </Section>
        <Section>
          <PricingCard
            title={t.pages.plan}
            description={t.planCopy}
            benefits={t.planBenefits}
            href={pageUrl(locale, "plan")}
            action={t.pages.plan}
          />
        </Section>
        <Section>
          <SectionHeading title={t.pages.faq} />
          <Accordion items={t.faqItems} />
        </Section>
        <Section>
          <h2>{t.start}</h2>
          <Link className="button" href={pageUrl(locale, "courses")}>
            {t.explore}
          </Link>
        </Section>
      </Container>
    </>
  );
}

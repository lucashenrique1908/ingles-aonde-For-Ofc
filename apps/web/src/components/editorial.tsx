import Image from "next/image";
import Link from "next/link";
import { brand } from "@platform/config/brand";
import { Badge, Card } from "./ui";
export function Logo({ href }: { href: string }) {
  return (
    <Link className="logo" href={href}>
      <Image
        src={brand.logo.primary ?? brand.logo.favicon}
        width={36}
        height={36}
        alt=""
      />
      <span>{brand.commercialName}</span>
    </Link>
  );
}
export function CourseCard({
  title,
  summary,
  level,
  href,
  action,
}: {
  title: string;
  summary: string;
  level: string;
  href: string;
  action: string;
}) {
  return (
    <Card>
      <Badge>{level}</Badge>
      <h3>{title}</h3>
      <p>{summary}</p>
      <Link className="text-link" href={href}>
        {action} <span aria-hidden="true">↗</span>
      </Link>
    </Card>
  );
}
export function VideoCard({
  title,
  description,
  href,
  action,
}: {
  title: string;
  description: string;
  href?: string;
  action: string;
}) {
  return (
    <Card>
      <h3>{title}</h3>
      <p>{description}</p>
      {href && <Link href={href}>{action}</Link>}
    </Card>
  );
}
export function PricingCard({
  title,
  description,
  benefits,
  href,
  action,
}: {
  title: string;
  description: string;
  benefits: readonly string[];
  href: string;
  action: string;
}) {
  return (
    <Card className="pricing">
      <h2>{title}</h2>
      <p>{description}</p>
      <ul>
        {benefits.map((benefit) => (
          <li key={benefit}>{benefit}</li>
        ))}
      </ul>
      <Link className="button" href={href}>
        {action}
      </Link>
    </Card>
  );
}
export function TestimonialCard({
  quote,
  attribution,
}: {
  quote: string;
  attribution: string;
}) {
  return (
    <Card>
      <figure>
        <blockquote>{quote}</blockquote>
        <figcaption>{attribution}</figcaption>
      </figure>
    </Card>
  );
}

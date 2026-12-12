import type { ComponentProps, ReactNode } from "react";
export function Button(p: ComponentProps<"button">) {
  return (
    <button type="button" {...p} className={`button ${p.className ?? ""}`} />
  );
}
export function Input(p: ComponentProps<"input">) {
  return <input {...p} />;
}
export function Textarea(p: ComponentProps<"textarea">) {
  return <textarea {...p} />;
}
export function Select(p: ComponentProps<"select">) {
  return <select {...p} />;
}
export function Checkbox(p: Omit<ComponentProps<"input">, "type">) {
  return <input {...p} type="checkbox" />;
}
export function Radio(p: Omit<ComponentProps<"input">, "type">) {
  return <input {...p} type="radio" />;
}
export function Card(p: ComponentProps<"article">) {
  return <article {...p} className={`card ${p.className ?? ""}`} />;
}
export function Badge({ children }: { children: ReactNode }) {
  return <span className="badge">{children}</span>;
}
export function Avatar({
  initials,
  label,
}: {
  initials: string;
  label: string;
}) {
  return (
    <span className="avatar" role="img" aria-label={label}>
      {initials}
    </span>
  );
}
export function Dialog(p: ComponentProps<"dialog">) {
  return <dialog {...p} />;
}
export function Dropdown(p: ComponentProps<"details">) {
  return <details {...p} />;
}
export function Accordion({
  items,
}: {
  items: readonly { question: string; answer: string }[];
}) {
  return (
    <div>
      {items.map((item) => (
        <details key={item.question}>
          <summary>{item.question}</summary>
          <p>{item.answer}</p>
        </details>
      ))}
    </div>
  );
}
export function Tooltip({
  label,
  children,
}: {
  label: string;
  children: ReactNode;
}) {
  return <span title={label}>{children}</span>;
}
export function Alert({ children }: { children: ReactNode }) {
  return (
    <div className="notice" role="status">
      {children}
    </div>
  );
}
export function Skeleton() {
  return <div className="skeleton" aria-hidden="true" />;
}
export function Spinner({ label }: { label: string }) {
  return (
    <span role="status" className="spinner">
      {label}
    </span>
  );
}
export function EmptyState({ children }: { children: ReactNode }) {
  return (
    <p role="status" className="notice">
      {children}
    </p>
  );
}
export function ErrorState({ children }: { children: ReactNode }) {
  return (
    <div role="alert" className="notice">
      {children}
    </div>
  );
}
export function Container(p: ComponentProps<"div">) {
  return <div {...p} className={`container ${p.className ?? ""}`} />;
}
export function Section(p: ComponentProps<"section">) {
  return <section {...p} className={`section ${p.className ?? ""}`} />;
}
export function SectionHeading({
  title,
  description,
}: {
  title: string;
  description?: string;
}) {
  return (
    <div className="section-heading">
      <h2>{title}</h2>
      {description && <p>{description}</p>}
    </div>
  );
}

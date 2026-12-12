"use client";
import { useState } from "react";
import { Alert, Button, Input, Textarea } from "../components/ui";
import type { Locale } from "../config/routes";
import { messages } from "../content/messages";
import {
  contactFields,
  contactLimits,
  validateContact,
  type ContactField,
} from "./contact-validation";
export function ContactForm({ locale }: { locale: Locale }) {
  const t = messages[locale];
  const [result, setResult] = useState<ContactField[] | null>(null);
  return (
    <form
      noValidate
      onSubmit={(event) => {
        event.preventDefault();
        const errors = validateContact(new FormData(event.currentTarget));
        setResult(errors);
        if (errors[0])
          event.currentTarget
            .querySelector<HTMLElement>("#contact-" + errors[0])
            ?.focus();
      }}
    >
      {contactFields.map((field, index) => {
        const props = {
          name: field,
          id: "contact-" + field,
          required: true,
          maxLength: contactLimits[field][1],
          "aria-invalid": result?.includes(field) || undefined,
          "aria-describedby": result?.includes(field)
            ? "contact-status"
            : undefined,
        };
        return (
          <label key={field}>
            {t.fields[index]}
            {field === "message" ? (
              <Textarea {...props} rows={5} />
            ) : (
              <Input
                {...props}
                type={field === "email" ? "email" : "text"}
                autoComplete={
                  field === "email" || field === "name" ? field : undefined
                }
              />
            )}
          </label>
        );
      })}
      <div>
        <Button type="submit">{t.validate}</Button>
      </div>
      {result && (
        <div id="contact-status">
          <Alert>{result.length ? t.invalid : t.valid}</Alert>
        </div>
      )}
    </form>
  );
}

export const contactFields = ["name", "email", "subject", "message"] as const;
export type ContactField = (typeof contactFields)[number];
export const contactLimits = {
  name: [2, 100],
  email: [3, 254],
  subject: [3, 120],
  message: [10, 2000],
} as const;
export function validateContact(values: Pick<FormData, "get">) {
  return contactFields.filter((field) => {
    const value = values.get(field);
    if (typeof value !== "string") return true;
    const [min, max] = contactLimits[field];
    const text = value.trim();
    return (
      text.length < min ||
      text.length > max ||
      (field === "email" && !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(text))
    );
  });
}

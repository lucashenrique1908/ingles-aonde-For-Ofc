import { expect, it } from "vitest";
import { validateContact } from "./contact-validation";
it("validates trimmed text and rejects invalid email and missing message", () => {
  const data = new FormData();
  data.set("name", " Ana ");
  data.set("email", "invalid");
  data.set("subject", "Course");
  expect(validateContact(data)).toEqual(["email", "message"]);
  data.set("email", "ana@example.test");
  data.set("message", "I want to learn English.");
  expect(validateContact(data)).toEqual([]);
});

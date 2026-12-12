import { expect, it } from "vitest";
import { initialLocale, pageUrl } from "./routes";
import { webEnvironment } from "./env";
it("supports weighted languages and falls back to Portuguese", () => {
  expect(initialLocale("pt-PT;q=0.3,en-GB;q=0.9")).toBe("en");
  expect(initialLocale("es,en;q=0")).toBe("pt");
  expect(pageUrl("en", "courses", "a b")).toBe("/en/cursos/a%20b");
});
it("requires production and an HTTPS origin for indexation", () => {
  expect(
    webEnvironment({ SITE_ENV: "demo", SITE_URL: "https://preview.example" })
      .indexable,
  ).toBe(false);
  expect(webEnvironment({ SITE_ENV: "production" }).indexable).toBe(false);
  expect(() =>
    webEnvironment({ SITE_ENV: "production", SITE_URL: "http://example.test" }),
  ).toThrow();
});

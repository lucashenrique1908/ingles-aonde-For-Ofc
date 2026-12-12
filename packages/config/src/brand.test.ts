import { expect, it } from "vitest";
import { brand } from "./brand";
it("provides bilingual branding without fabricated contact details", () => {
  expect(brand.commercialName.trim()).not.toBe("");
  expect(brand.description.pt).not.toBe(brand.description.en);
  expect(Object.values(brand.contact).filter(Boolean)).toEqual([[]]);
});

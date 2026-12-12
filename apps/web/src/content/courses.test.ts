import { expect, it } from "vitest";
import { findCourses } from "./courses";
it("combines accent-insensitive search, level and category", () => {
  expect(
    findCourses("pt", " INGLES ", "A2", "travel").map((course) => course.slug),
  ).toEqual(["ingles-em-viagem"]);
  expect(findCourses("en", "airport", "A1", "travel")).toEqual([]);
});

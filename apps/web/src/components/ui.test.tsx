import { renderToStaticMarkup } from "react-dom/server";
import { expect, it } from "vitest";
import { Accordion, Button } from "./ui";
it("uses native keyboard disclosure and defaults buttons away from form submission", () => {
  expect(
    renderToStaticMarkup(
      <Accordion items={[{ question: "Question", answer: "Answer" }]} />,
    ),
  ).toContain("<details><summary>Question</summary>");
  expect(renderToStaticMarkup(<Button disabled>Save</Button>)).toContain(
    'type="button" disabled=""',
  );
});

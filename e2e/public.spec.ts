import { test, expect } from "@playwright/test";
test("home, navigation, locale and persistence", async ({ page }) => {
  await page.goto("/pt");
  await expect(page.getByRole("heading", { level: 1 })).toHaveText(
    "Inglês para a vida real.",
  );
  await page
    .getByRole("navigation", { name: "Menu" })
    .getByRole("link", { name: "Cursos", exact: true })
    .click();
  await expect(page).toHaveURL(/\/pt\/cursos$/);
  const english = page.getByRole("link", { name: "English", exact: true });
  await expect(english).toHaveAttribute("href", "/en/cursos");
  await english.click();
  await expect(page.getByRole("heading", { level: 1 })).toHaveText("Courses");
  await expect(page.locator("html")).toHaveAttribute("lang", "en");
  await page.goto("/");
  await expect(page).toHaveURL(/\/en$/);
});
test("catalogue filters and course details", async ({ page }) => {
  await page.goto("/pt/cursos");
  await page.getByRole("searchbox").fill("viagem");
  await page.getByLabel("Nível").selectOption("A1");
  await expect(page.getByRole("status")).toContainText("Nenhum curso");
  await page.getByLabel("Nível").selectOption("A2");
  await page.getByLabel("Categoria").selectOption("travel");
  await page.getByRole("link", { name: "Ver curso" }).click();
  await expect(page.getByRole("heading", { level: 1 })).toHaveText(
    "Inglês em viagem",
  );
  const missing = await page.goto("/pt/cursos/inexistente");
  expect(missing?.status()).toBe(404);
  await expect(page.getByRole("heading", { level: 1 })).toHaveText(
    "Página indisponível",
  );
});
test("monthly membership, FAQ and local contact validation", async ({
  page,
}) => {
  await page.goto("/en/assinatura");
  await expect(
    page.getByRole("heading", { name: "Monthly membership" }),
  ).toBeVisible();
  await expect(
    page.getByText(/annual membership|checkout|course bundle/i),
  ).toHaveCount(0);
  await page.goto("/en/faq");
  await page.getByText("Can I subscribe now?").click();
  await expect(page.getByText(/still in preparation/)).toBeVisible();
  await page.goto("/en/contactos");
  await page.getByRole("button", { name: "Validate fields" }).click();
  await expect(page.getByLabel("Name", { exact: true })).toBeFocused();
  await page.getByLabel("Name", { exact: true }).fill("Demo Visitor");
  await page.getByLabel("Email", { exact: true }).fill("demo@example.test");
  await page.getByLabel("Subject").fill("Course information");
  await page
    .getByLabel("Message")
    .fill("I would like to know when courses open.");
  await page.getByRole("button", { name: "Validate fields" }).click();
  await expect(page.getByRole("status")).toContainText(
    "Your message was not sent",
  );
});
for (const width of [320, 390, 768, 1280, 1920]) {
  test("keyboard and layout at " + width + "px", async ({ page }) => {
    await page.setViewportSize({ width, height: 900 });
    await page.goto("/pt");
    await page.keyboard.press("Tab");
    await expect(
      page.getByRole("link", { name: "Saltar para o conteúdo" }),
    ).toBeFocused();
    expect(
      await page.evaluate(() => document.documentElement.scrollWidth),
    ).toBeLessThanOrEqual(width);
    if (width < 940) {
      await page.locator("summary").filter({ hasText: "Menu" }).focus();
      await page.keyboard.press("Enter");
      await page
        .getByRole("navigation", { name: "Menu" })
        .getByRole("link", { name: "Cursos", exact: true })
        .click();
      await expect(page).toHaveURL(/\/pt\/cursos$/);
    }
  });
}
test("demo stays unindexed and private routes are absent", async ({
  request,
}) => {
  expect((await request.get("/pt")).headers()["x-robots-tag"]).toBe(
    "noindex, nofollow",
  );
  for (const path of ["/pt/owner", "/en/dashboard", "/pt/aluno", "/admin"])
    expect((await request.get(path)).status(), path).toBe(404);
});

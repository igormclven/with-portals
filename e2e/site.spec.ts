import AxeBuilder from "@axe-core/playwright";
import { expect, test, type Page } from "@playwright/test";

async function collectErrors(page: Page) {
  const errors: string[] = [];
  page.on("console", (message) => {
    if (message.type() === "error") {
      errors.push(message.text());
    }
  });
  page.on("pageerror", (error) => errors.push(error.message));
  return errors;
}

async function expectNoSeriousAxeViolations(page: Page) {
  const results = await new AxeBuilder({ page })
    .withTags(["wcag2a", "wcag2aa", "wcag21a", "wcag21aa"])
    .analyze();
  const serious = results.violations.filter(
    (violation) => violation.impact === "serious" || violation.impact === "critical",
  );
  expect(serious).toEqual([]);
}

test("loads the portal showcase without console errors", async ({ page }) => {
  const errors = await collectErrors(page);
  await page.goto("/");

  await expect(
    page.getByRole("heading", { level: 1, name: "Portales en React, sin límites de DOM" }),
  ).toBeVisible();
  await expect(
    page.getByRole("heading", { level: 2, name: "Cuatro formas de usar un portal" }),
  ).toBeVisible();
  expect(errors).toEqual([]);
});

test("opens and closes the accessible modal with focus management", async ({ page }) => {
  const errors = await collectErrors(page);
  await page.goto("/");

  const trigger = page.getByRole("button", { name: "Abrir modal" });
  await trigger.click();

  const dialog = page.getByRole("dialog", { name: "Modal con portal" });
  await expect(dialog).toBeVisible();
  await expect(dialog).toHaveAttribute("open");
  await expect(page.locator("#modal-root")).toContainText("Modal con portal");

  const focusInside = await page.evaluate(() => {
    const openDialog = document.querySelector("dialog[open]");
    return Boolean(
      openDialog && document.activeElement && openDialog.contains(document.activeElement),
    );
  });
  expect(focusInside).toBe(true);

  const overflow = await page.evaluate(() => getComputedStyle(document.documentElement).overflow);
  expect(overflow).toBe("hidden");

  await page.keyboard.press("Escape");
  await expect(dialog).toBeHidden();
  await expect(trigger).toBeFocused();

  await trigger.click();
  await page.getByRole("button", { name: "Cerrar modal" }).click();
  await expect(dialog).toBeHidden();

  await trigger.click();
  await page.mouse.click(8, 8);
  await expect(dialog).toBeHidden();
  expect(errors).toEqual([]);
});

test("stacks nested modals and closes only the top one with Escape", async ({ page }) => {
  await page.goto("/");

  await page.getByRole("button", { name: "Abrir primer modal" }).click();
  await expect(page.getByRole("dialog", { name: "Primer modal" })).toBeVisible();

  await page.getByRole("button", { name: "Abrir segundo modal" }).click();
  await expect(page.getByRole("dialog", { name: "Segundo modal" })).toBeVisible();

  await page.keyboard.press("Escape");
  await expect(page.getByRole("dialog", { name: "Segundo modal" })).toBeHidden();
  await expect(page.getByRole("dialog", { name: "Primer modal" })).toBeVisible();

  await page.keyboard.press("Escape");
  await expect(page.getByRole("dialog", { name: "Primer modal" })).toBeHidden();
});

test("renders stacked toasts in the toast portal", async ({ page }) => {
  await page.goto("/");

  await page.getByRole("button", { name: "Lanzar tres" }).click();
  const statuses = page.locator("#toast-root output");
  await expect(statuses).toHaveCount(3);

  await page.getByRole("button", { name: "Cerrar notificación: Segundo aviso" }).click();
  await expect(statuses).toHaveCount(2);
});

test("bubbles events through the React tree from the portal", async ({ page }) => {
  await page.goto("/");

  const portalButton = page.getByRole("button", { name: "Botón dentro del portal" });
  await expect(page.locator("#bubble-root")).toContainText("Botón dentro del portal");
  await portalButton.click();

  await expect(page.getByTestId("parent-clicks")).toHaveText("1");
  await expect(page.getByTestId("button-clicks")).toHaveText("1");
});

test("has no serious accessibility violations", async ({ page }) => {
  await page.emulateMedia({ reducedMotion: "reduce" });
  await page.goto("/");
  await expectNoSeriousAxeViolations(page);

  await page.getByRole("button", { name: "Abrir modal" }).click();
  await expect(page.getByRole("dialog", { name: "Modal con portal" })).toBeVisible();
  await expectNoSeriousAxeViolations(page);
});

test("does not overflow horizontally on mobile", async ({ page }) => {
  await page.setViewportSize({ width: 375, height: 812 });
  await page.goto("/");

  const hasOverflow = await page.evaluate(
    () => document.documentElement.scrollWidth > window.innerWidth,
  );
  expect(hasOverflow).toBe(false);
});

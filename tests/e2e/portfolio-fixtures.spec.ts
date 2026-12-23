import AxeBuilder from "@axe-core/playwright";
import { expect, test } from "@playwright/test";
import { fixtures } from "./servers.mjs";

test.use({ baseURL: fixtures });

test("lists approved events and filters by type", async ({ page }) => {
  await page.goto("/portfolio");
  const cards = page.getByRole("article");
  await expect(cards).toHaveCount(6);
  await expect(page.getByText("Pending fixture")).toHaveCount(0);
  const filter = page.getByRole("button", { name: "Wedding", exact: true });
  await filter.click();
  await expect(filter).toHaveAttribute("aria-pressed", "true");
  await expect(cards).toHaveCount(2);
});

test("pending events are not reachable", async ({ page }) => {
  expect((await page.goto("/portfolio/fixture-pending"))?.status()).toBe(404);
});

test("event page shows supplied facts only", async ({ page }) => {
  await page.goto("/portfolio/fixture-event-1");
  await expect(page.getByText("Fixture venue", { exact: true })).toBeVisible();
  await expect(page.getByText("Fixture studio")).toBeVisible();
  await page.goto("/portfolio/fixture-event-2");
  await expect(page.getByText("Venue", { exact: true })).toHaveCount(0);
  await expect(page.getByText("With thanks to")).toHaveCount(0);
  await page.getByRole("link", { name: "Plan your event" }).last().click();
  await expect(page.getByLabel("Type of event")).toHaveValue(
    "pre-wedding-celebrations",
  );
});

test("gallery viewer works by keyboard", async ({ page }) => {
  await page.goto("/portfolio/fixture-event-1");
  const photo = page.getByRole("button", { name: /View larger/ }).first();
  await photo.focus();
  await page.keyboard.press("Enter");
  const viewer = page.getByRole("dialog", { name: "Photo viewer" });
  await expect(viewer).toContainText("Photo 1 of 4");
  await page.keyboard.press("ArrowRight");
  await expect(viewer).toContainText("Photo 2 of 4");
  await page.keyboard.press("ArrowLeft");
  await page.keyboard.press("ArrowLeft");
  await expect(viewer).toContainText("Photo 4 of 4");
  await viewer.getByRole("button", { name: "Next" }).click();
  await expect(viewer).toContainText("Photo 1 of 4");
  const { violations } = await new AxeBuilder({ page })
    .include("dialog.viewer")
    .analyze();
  expect(violations.map((v) => v.id)).toEqual([]);
  await page.keyboard.press("Escape");
  await expect(viewer).toBeHidden();
  await expect(photo).toBeFocused();
});

test("templates pass axe and fit narrow screens", async ({ page }) => {
  for (const path of ["/portfolio", "/portfolio/fixture-event-1", "/"]) {
    await page.setViewportSize({ width: 320, height: 800 });
    await page.goto(path);
    expect(
      await page.evaluate(() => document.documentElement.scrollWidth),
    ).toBe(320);
    const { violations } = await new AxeBuilder({ page }).analyze();
    expect(violations.map((v) => v.id)).toEqual([]);
  }
});

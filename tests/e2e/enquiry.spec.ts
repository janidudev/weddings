import { readFileSync } from "node:fs";
import AxeBuilder from "@axe-core/playwright";
import { expect, test, type Page } from "@playwright/test";
import { live, preview } from "./servers.mjs";

async function fill(page: Page, name = "Test Person") {
  await page.getByLabel("Full name").fill(name);
  await page.getByLabel("Email").fill("test@example.com");
  await page.getByLabel("Phone").fill("+94 70 000 0000");
  await page.getByLabel("Type of event").selectOption("corporate-events");
  await page.getByLabel("JADE may contact me").check();
}
const send = (page: Page) => page.getByRole("button", { name: "Send enquiry" });
const payload = (change = {}) => ({
  id: crypto.randomUUID(),
  name: "Test Person",
  email: "test@example.com",
  phone: "+94 70 000 0000",
  eventType: "other",
  date: "",
  venue: "",
  guests: "",
  budget: "",
  message: "",
  consent: true,
  reference: "",
  ...change,
});

test("empty form lists every problem and moves focus to it", async ({
  page,
}) => {
  await page.goto("/contact");
  await send(page).click();
  const summary = page.getByRole("alert").filter({ hasText: "Please check" });
  await expect(summary).toBeFocused();
  await expect(summary.getByRole("link")).toHaveCount(5);
  await expect(page.getByLabel("Full name")).toHaveAttribute(
    "aria-invalid",
    "true",
  );
  await expect(page.getByLabel("Full name")).toHaveAccessibleDescription(
    "Enter your name.",
  );
  const { violations } = await new AxeBuilder({ page }).analyze();
  expect(violations.map((v) => v.id)).toEqual([]);
  await summary.getByRole("link", { name: "Email" }).click();
  await expect(page.getByLabel("Email")).toBeFocused();
  await page.getByLabel("Email").fill("test@example.com");
  await expect(page.getByText("Enter your email address.")).toHaveCount(0);
});

test("server checks the form when the browser rules cannot load", async ({
  page,
}) => {
  await page.goto("/contact", { waitUntil: "networkidle" });
  let blocked = 0;
  await page.route("**/_next/static/chunks/**", (route) => {
    blocked++;
    return route.abort();
  });
  await send(page).click();
  await expect(page.getByText("Enter your name.")).toBeVisible();
  expect(blocked).toBeGreaterThan(0);
  await fill(page);
  await send(page).click();
  await expect(page.getByText("Preview only. Nothing was sent.")).toBeVisible();
});

test("past date and negative guests are refused", async ({ page }) => {
  await page.goto("/contact");
  await fill(page);
  await page.getByLabel("Preferred date").fill("2020-01-01");
  await page.getByLabel("Estimated guests").fill("-20");
  await send(page).click();
  await expect(page.getByText("Choose today or a later date.")).toBeVisible();
  await expect(page.getByText("Enter a whole number of guests")).toBeVisible();
  await expect(page.getByLabel("Full name")).toHaveValue("Test Person");
});

test("preview confirms that nothing was sent", async ({ page }) => {
  await page.goto("/contact");
  await fill(page);
  await page.getByLabel("Preferred date").fill("2030-06-15");
  await page.getByLabel("Venue or location").fill("Galle");
  await page.getByLabel("Anything else").fill("Line one\nLine two");
  await send(page).click();
  const result = page
    .getByRole("status")
    .filter({ hasText: "Nothing was sent" });
  await expect(result).toBeFocused();
  await expect(page.getByText("has been sent")).toHaveCount(0);
});

test("only valid event types are preselected", async ({ page }) => {
  await page.goto("/contact?event=private-celebrations");
  await expect(page.getByLabel("Type of event")).toHaveValue(
    "private-celebrations",
  );
  await page.goto("/contact?event=%3Cscript%3E");
  await expect(page.getByLabel("Type of event")).toHaveValue("");
});

test("double clicks send once, with a loading state", async ({ page }) => {
  let requests = 0;
  await page.route("**/api/enquiries", async (route) => {
    requests++;
    await new Promise((resolve) => setTimeout(resolve, 500));
    await route.continue();
  });
  await page.goto("/contact");
  await fill(page);
  await send(page).dblclick();
  await expect(
    page.getByRole("button", { name: "Sending your enquiry" }),
  ).toHaveAttribute("aria-disabled", "true");
  await expect(page.getByText("Preview only. Nothing was sent.")).toBeVisible();
  expect(requests).toBe(1);
});

test("network failure keeps the answers and reuses the ID on retry", async ({
  page,
}) => {
  const ids: string[] = [];
  await page.route("**/api/enquiries", async (route) => {
    ids.push(route.request().postDataJSON().id);
    if (ids.length === 1) return route.abort();
    await route.continue();
  });
  await page.goto("/contact");
  await fill(page);
  await send(page).click();
  await expect(
    page.getByText("We could not confirm that your enquiry was sent."),
  ).toBeVisible();
  await expect(page.getByLabel("Full name")).toHaveValue("Test Person");
  await send(page).click();
  await expect(page.getByText("Preview only. Nothing was sent.")).toBeVisible();
  expect(ids[0]).toBe(ids[1]);
});

test("server and limit errors offer another way to get in touch", async ({
  page,
}) => {
  let status = 503;
  let error = "unavailable";
  await page.route("**/api/enquiries", (route) =>
    route.fulfill({ status, json: { error } }),
  );
  await page.goto("/contact");
  await fill(page);
  await send(page).click();
  const alert = page.locator("[data-state=problem]");
  await expect(alert).toContainText("Your enquiry was not sent");
  await expect(
    alert.getByRole("link", { name: "+94 70 000 0000" }),
  ).toBeVisible();
  status = 429;
  error = "rate_limited";
  await send(page).click();
  await expect(alert).toContainText("several attempts");
});

test("API rejects malformed, oversized, unknown and spam requests", async ({
  request,
}) => {
  const url = `${preview}/api/enquiries`;
  const post = (data: unknown) => request.post(url, { data });
  expect((await post(payload())).status()).toBe(200);
  expect((await post(payload({ consent: false }))).status()).toBe(400);
  expect((await post(payload({ date: "2020-01-01" }))).status()).toBe(400);
  expect((await post(payload({ to: "x@example.com" }))).status()).toBe(400);
  expect((await post(payload({ reference: "spam" }))).status()).toBe(422);
  expect((await post(payload({ message: "x".repeat(20_000) }))).status()).toBe(
    400,
  );
  expect(
    (
      await request.post(url, {
        headers: { "Content-Type": "application/json" },
        data: "{broken",
      })
    ).status(),
  ).toBe(400);
  expect((await request.post(url, { form: { name: "x" } })).status()).toBe(400);
  expect((await request.get(url)).status()).toBe(405);
  const response = await post(payload());
  expect(response.headers()["cache-control"]).toContain("no-store");
});

test.describe("live delivery with mocked providers", () => {
  test.describe.configure({ mode: "serial" });

  test("reports success only after the provider accepts", async ({ page }) => {
    await page.goto(`${live}/contact`);
    await fill(page, "Success Person");
    await send(page).click();
    await expect(page.getByText("Your enquiry has been sent")).toBeVisible();
    const mail = readFileSync("test-results/outbox.jsonl", "utf8");
    expect(mail).toContain("Name: Success Person");
    expect(mail).toContain('"to":["owner@example.com"]');
  });

  test("provider failure is reported and can be retried", async ({ page }) => {
    await page.goto(`${live}/contact`);
    await fill(page, "Fail");
    await send(page).click();
    await expect(page.getByText("Your enquiry was not sent")).toBeVisible();
    await expect(page.getByLabel("Full name")).toHaveValue("Fail");
    await page.getByLabel("Full name").fill("Second Try");
    await send(page).click();
    await expect(page.getByText("Your enquiry has been sent")).toBeVisible();
  });

  test("limits repeated attempts", async ({ request }) => {
    const codes = [];
    for (let i = 0; i < 24; i++)
      codes.push(
        (await request.post(`${live}/api/enquiries`, { data: {} })).status(),
      );
    expect(codes).toContain(429);
  });
});

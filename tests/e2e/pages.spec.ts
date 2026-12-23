import AxeBuilder from "@axe-core/playwright";
import { expect, test, type Page } from "@playwright/test";
import { routes } from "./routes.mjs";

const widths = [320, 375, 390, 768, 1024, 1440, 1920];

/** Scrolls through the page so lazy images load, then returns to the top. */
async function settle(page: Page) {
  await page.evaluate(async () => {
    for (let y = 0; y < document.documentElement.scrollHeight; y += 700) {
      window.scrollTo(0, y);
      await new Promise((resolve) => setTimeout(resolve, 40));
    }
    window.scrollTo(0, 0);
  });
}

for (const route of routes) {
  test(`${route} renders cleanly`, async ({ page }) => {
    const problems: string[] = [];
    page.on("console", (m) => {
      if (["error", "warning"].includes(m.type())) problems.push(m.text());
    });
    page.on("pageerror", (error) => problems.push(error.message));
    page.on("response", (r) => {
      if (r.status() >= 400) problems.push(`${r.status()} ${r.url()}`);
    });
    const response = await page.goto(route);
    expect(response?.status()).toBe(200);
    await expect(page.locator("h1")).toHaveCount(1);
    await settle(page);
    await expect
      .poll(() =>
        page.evaluate(() =>
          [...document.images]
            .filter((image) => !image.complete || !image.naturalWidth)
            .map((image) => image.src),
        ),
      )
      .toEqual([]);
    const levels = await page
      .locator("h1, h2, h3")
      .evaluateAll((all) => all.map((h) => Number(h.tagName[1])));
    levels.forEach((level, i) =>
      expect(
        level - (levels[i - 1] ?? 0),
        "heading level skipped",
      ).toBeLessThan(2),
    );
    expect(problems).toEqual([]);
  });

  test(`${route} fits every width`, async ({ page }) => {
    await page.goto(route);
    for (const width of widths) {
      await page.setViewportSize({ width, height: 900 });
      const outside = await page.evaluate(() => {
        const wide = document.documentElement.clientWidth;
        const root = document.documentElement.scrollWidth - wide;
        const items = [
          ...document.querySelectorAll("main *, footer *, header *"),
        ]
          .filter((el) => {
            const box = el.getBoundingClientRect();
            return (
              box.width > 0 &&
              (box.right > wide + 1 || box.left < -1) &&
              !el.closest("[aria-hidden=true], .sr-only, .photo-frame, dialog")
            );
          })
          .map((el) => `${el.tagName}.${el.className}`);
        return { root, items };
      });
      expect(outside, `${width}px`).toEqual({ root: 0, items: [] });
    }
  });

  for (const viewport of [
    { width: 1440, height: 900 },
    { width: 390, height: 844 },
  ])
    test(`${route} passes axe at ${viewport.width}px`, async ({ page }) => {
      await page.setViewportSize(viewport);
      await page.goto(route);
      await page
        .locator("details")
        .evaluateAll((all) => all.forEach((d) => d.setAttribute("open", "")));
      const { violations } = await new AxeBuilder({ page })
        .withTags([
          "wcag2a",
          "wcag2aa",
          "wcag21a",
          "wcag21aa",
          "wcag22aa",
          "best-practice",
        ])
        .analyze();
      expect(
        violations.map(
          (v) => `${v.id}: ${v.nodes.map((n) => n.target).join(" | ")}`,
        ),
      ).toEqual([]);
    });
}

test("titles, descriptions and canonicals are unique and complete", async ({
  request,
}) => {
  const seen = new Set<string>();
  for (const route of routes) {
    const html = await (await request.get(route)).text();
    const title = html.match(/<title>([^<]+)/)?.[1] ?? "";
    const description =
      html.match(/<meta name="description" content="([^"]+)/)?.[1] ?? "";
    const canonical = html.match(/rel="canonical" href="([^"]+)/)?.[1] ?? "";
    expect(title.length, `${route} title`).toBeGreaterThan(20);
    expect(title.length, `${route} title`).toBeLessThanOrEqual(65);
    expect(description.length, `${route} description`).toBeGreaterThan(90);
    expect(description.length, `${route} description`).toBeLessThanOrEqual(165);
    expect(new URL(canonical).pathname).toBe(route);
    for (const value of [title, description, canonical]) {
      expect(seen.has(value), value).toBe(false);
      seen.add(value);
    }
    expect(html).toContain('property="og:image"');
    for (const [, json] of html.matchAll(
      /<script type="application\/ld\+json">(.*?)<\/script>/g,
    ))
      expect(JSON.parse(json)["@context"]).toBe("https://schema.org");
    expect(html).toContain("noindex");
  }
});

test("every internal link resolves and none is empty", async ({ request }) => {
  const links = new Set<string>();
  for (const route of routes) {
    const html = await (await request.get(route)).text();
    for (const [, href] of html.matchAll(/<a[^>]+href="([^"]*)"/g))
      links.add(href);
  }
  expect(links.has("") || links.has("#")).toBe(false);
  for (const href of links) {
    if (!href.startsWith("/")) {
      expect(href).toMatch(/^(https:\/\/|tel:\+|mailto:|#content$)/);
      continue;
    }
    expect((await request.get(href)).status(), href).toBe(200);
  }
});

test("unknown addresses return the branded 404", async ({ page }) => {
  for (const path of [
    "/nope",
    "/services/nope",
    "/portfolio/nope",
    "/portfolio/fixture-event-1",
  ]) {
    expect((await page.goto(path))?.status(), path).toBe(404);
    await expect(page.getByRole("heading", { level: 1 })).toContainText(
      "guest list",
    );
    await expect(
      page.getByRole("link", { name: "Go to the homepage" }),
    ).toBeVisible();
  }
});

test("404 page passes axe", async ({ page }) => {
  await page.goto("/nope");
  const { violations } = await new AxeBuilder({ page }).analyze();
  expect(violations.map((v) => v.id)).toEqual([]);
});

test("old enquiry address redirects to contact", async ({ page }) => {
  await page.goto("/enquire");
  await expect(page).toHaveURL(/\/contact$/);
});

test("skip link moves focus to the content", async ({ page }) => {
  await page.goto("/about");
  await page.keyboard.press("Tab");
  const skip = page.getByRole("link", { name: "Skip to content" });
  await expect(skip).toBeFocused();
  await expect(skip).toBeInViewport();
  await page.keyboard.press("Enter");
  await expect(page.locator("#content")).toBeFocused();
});

test("mobile menu works by keyboard and touch", async ({ page }) => {
  await page.setViewportSize({ width: 375, height: 812 });
  await page.goto("/");
  const open = page.getByRole("button", { name: "Menu" });
  const menu = page.getByRole("dialog", { name: "Site menu" });
  await open.focus();
  await page.keyboard.press("Enter");
  await expect(menu).toBeVisible();
  await expect(open).toHaveAttribute("aria-expanded", "true");
  for (let i = 0; i < 14; i++) {
    await page.keyboard.press("Tab");
    const escaped = await page.evaluate(() => {
      const active = document.activeElement;
      return active !== document.body && !active?.closest("dialog");
    });
    expect(escaped).toBe(false);
  }
  await page.keyboard.press("Escape");
  await expect(menu).toBeHidden();
  await expect(open).toBeFocused();
  await open.click();
  await menu.getByRole("link", { name: "Services" }).click();
  await expect(page).toHaveURL(/\/services$/);
  await expect(menu).toBeHidden();
});

test("menu closes when its link is the current page", async ({ page }) => {
  await page.setViewportSize({ width: 375, height: 812 });
  await page.goto("/about");
  await page.getByRole("button", { name: "Menu" }).click();
  const menu = page.getByRole("dialog", { name: "Site menu" });
  await menu.getByRole("link", { name: "About" }).click();
  await expect(menu).toBeHidden();
});

test("questions open by keyboard", async ({ page }) => {
  await page.goto("/faq");
  const question = page.locator("summary").first();
  const answer = page.getByText(
    "Weddings, Sangeet and other pre-wedding celebrations",
  );
  await expect(answer).toBeHidden();
  await question.focus();
  await page.keyboard.press("Enter");
  await expect(answer).toBeVisible();
});

test("reduced motion removes scroll and hover movement", async ({
  browser,
}) => {
  const context = await browser.newContext({ reducedMotion: "reduce" });
  const page = await context.newPage();
  await page.goto("/");
  const names = await page
    .locator(".photo-frame img")
    .evaluateAll((all) =>
      all.map((img) => getComputedStyle(img).animationName),
    );
  expect(new Set(names)).toEqual(new Set(["none"]));
  await context.close();
});

test("wedding journey carries the event type to the form", async ({ page }) => {
  await page.goto("/");
  await page.getByRole("link", { name: "Wedding planning" }).first().click();
  await expect(page).toHaveURL(/wedding-planning$/);
  await page.getByRole("link", { name: "Enquire about your event" }).click();
  await expect(page).toHaveURL(/event=wedding-planning/);
  await expect(page.getByLabel("Type of event")).toHaveValue(
    "wedding-planning",
  );
});

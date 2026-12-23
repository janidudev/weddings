import { expect, test } from "@playwright/test";
import { live, preview } from "./servers.mjs";
import { routes } from "./routes.mjs";

test("live site is indexable and keeps production presentation clean", async ({
  request,
}) => {
  const response = await request.get(live);
  const html = await response.text();
  expect(response.headers()["x-robots-tag"]).toBeUndefined();
  expect(response.headers()["strict-transport-security"]).toBeTruthy();
  expect(html).toContain('content="index, follow"');
  expect(html).not.toContain("Website preview");
  expect(html).not.toContain("Placeholder photo");
  expect(html).toContain('href="https://jade.test"');
  const contact = await (await request.get(`${live}/contact`)).text();
  expect(contact).not.toContain("this preview will not send");
});

test("sitemap lists indexable pages only", async ({ request }) => {
  const xml = await (await request.get(`${live}/sitemap.xml`)).text();
  const paths = [...xml.matchAll(/<loc>([^<]+)/g)].map(
    (m) => new URL(m[1]).pathname,
  );
  // The empty portfolio stays out until an event is approved.
  expect(paths.sort()).toEqual(routes.filter((r) => r !== "/portfolio").sort());
  expect(await (await request.get(`${live}/portfolio`)).text()).toContain(
    'content="noindex, follow"',
  );
});

test("robots rules match the site stage", async ({ request }) => {
  const open = await (await request.get(`${live}/robots.txt`)).text();
  expect(open).toContain("Sitemap: https://jade.test/sitemap.xml");
  const closed = await request.get(preview);
  expect(closed.headers()["x-robots-tag"]).toBe("noindex, nofollow");
  expect(
    await (await request.get(`${preview}/robots.txt`)).text(),
  ).not.toContain("Sitemap");
});

test("security headers are present", async ({ request }) => {
  const headers = (await request.get(preview)).headers();
  expect(headers["x-content-type-options"]).toBe("nosniff");
  expect(headers["content-security-policy"]).toContain(
    "frame-ancestors 'none'",
  );
  expect(headers["x-powered-by"]).toBeUndefined();
});

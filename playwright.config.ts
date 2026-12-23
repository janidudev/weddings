import { defineConfig } from "@playwright/test";
import { fixtures, live, preview } from "./tests/e2e/servers.mjs";

const start = (url: string) =>
  `node node_modules/next/dist/bin/next start -H 127.0.0.1 -p ${new URL(url).port}`;

/** Run "npm run test:e2e:build" first. Uses the Chrome already installed. */
export default defineConfig({
  testDir: "tests/e2e",
  fullyParallel: true,
  workers: process.env.CI ? 2 : 6,
  reporter: [["list"]],
  use: {
    baseURL: preview,
    channel: process.env.CI ? undefined : "chrome",
    viewport: { width: 1440, height: 900 },
  },
  webServer: [
    {
      command: start(preview),
      url: preview,
      env: { SITE_STAGE: "preview", ENQUIRY_DELIVERY: "preview" },
    },
    {
      command: start(live),
      url: live,
      env: {
        TEST_BUILD_DIR: ".next-live",
        SITE_STAGE: "live",
        SITE_URL: "https://jade.test",
        ENQUIRY_DELIVERY: "live",
        RESEND_API_KEY: "dummy",
        ENQUIRY_FROM: "Site <site@example.com>",
        ENQUIRY_TO: "owner@example.com",
        UPSTASH_REDIS_REST_URL: "https://redis.test",
        UPSTASH_REDIS_REST_TOKEN: "dummy",
        CACHE_NAMESPACE: "e2e",
        NODE_OPTIONS: "--import ./tests/e2e/mock-providers.mjs",
      },
    },
    {
      command: start(fixtures),
      url: fixtures,
      env: { PORTFOLIO_FIXTURES: "1", SITE_STAGE: "preview" },
    },
  ],
});

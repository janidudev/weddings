// Builds the isolated live and fixture sites used by the browser tests.
import { spawnSync } from "node:child_process";
import { readFileSync, writeFileSync } from "node:fs";

// Next adds each output folder to tsconfig.json, so the file is restored.
const files = ["tsconfig.json"].map((file) => [file, readFileSync(file)]);
let failed = false;
try {
  for (const env of [
    {
      TEST_BUILD_DIR: ".next-live",
      SITE_STAGE: "live",
      SITE_URL: "https://jade.test",
      ENQUIRY_DELIVERY: "live",
    },
    { PORTFOLIO_FIXTURES: "1", SITE_STAGE: "preview" },
  ]) {
    const { status } = spawnSync(
      process.execPath,
      ["node_modules/next/dist/bin/next", "build", "--webpack"],
      { stdio: "inherit", env: { ...process.env, ...env } },
    );
    failed ||= status !== 0;
  }
} finally {
  for (const [file, content] of files) writeFileSync(file, content);
}
process.exitCode = failed ? 1 : 0;

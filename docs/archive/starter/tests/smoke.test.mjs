import { offers } from "../lib/site.ts";
const first = offers[0].slug;
import { test, before, after } from "node:test";
import assert from "node:assert/strict";
import { spawn } from "node:child_process";
import { setTimeout as sleep } from "node:timers/promises";

import { readFileSync, existsSync } from "node:fs";
const base = "http://127.0.0.1:3416";
const json = { "Content-Type": "application/json" };
const post = (data) =>
  fetch(base + "/api/enquiries", {
    method: "POST",
    headers: json,
    body: JSON.stringify(data),
  });
let server;
before(async () => {
  if (
    process.env.DATABASE_URL ||
    process.env.VERCEL ||
    [".env", ".env.local", ".env.production", ".env.production.local"].some(
      (f) =>
        existsSync(f) &&
        /^\s*(?:export )?DATABASE_URL[ \t]*=[ \t]*[^\s#]+/m.test(
          readFileSync(f, "utf8"),
        ),
    )
  )
    throw Error("Only run with a clean local demo configuration");
  server = spawn(
    process.execPath,
    [
      "node_modules/next/dist/bin/next",
      "start",
      "-H",
      "127.0.0.1",
      "-p",
      "3416",
    ],
    {
      env: {
        ...process.env,
        DEMO_MODE: "1",
        DATABASE_URL: "",
        UPSTASH_REDIS_REST_URL: "",
      },
      stdio: "inherit",
    },
  );
  for (let n = 0; n < 80; n++) {
    try {
      if ((await fetch(base)).ok) return;
    } catch {}
    await sleep(150);
  }
  throw Error("Demo server failed");
});
after(() => server?.kill());
test("static routes and regeneration budget", async () => {
  const { routes } = JSON.parse(
    readFileSync(".next/prerender-manifest.json", "utf8"),
  );
  for (const path of [
    "/",
    "/services",
    "/enquire",

    ...Object.keys(routes).filter((p) => p.startsWith("/services/")),
  ]) {
    assert.ok(routes[path]);
    if (path.startsWith("/services/"))
      assert.equal(routes[path].initialRevalidateSeconds, 900);
    assert.equal((await fetch(base + path)).status, 200);
  }
});
test("private data and validation", async () => {
  assert.equal((await fetch(base + "/api/admin?view=inbox")).status, 404);
  assert.equal((await post({ message: "bad" })).status, 400);
  assert.equal((await post({ message: "x".repeat(17000) })).status, 400);
});
test("parallel retries persist once and reject changed payload", async () => {
  const data = {
    id: crypto.randomUUID(),
    service: first,
    message: "Two people in May",
    email: "demo@example.com",
  };
  for (const result of await Promise.all([post(data), post(data)]))
    assert.equal(result.status, 200);
  assert.equal((await post({ ...data, message: "New message" })).status, 409);
});

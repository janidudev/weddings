/**
 * Preloaded into the "live" test server only. It replaces Resend and Upstash,
 * so no request leaves the machine. Every accepted email goes to a local file.
 */
import { appendFileSync, mkdirSync } from "node:fs";

const realFetch = globalThis.fetch;
const counts = new Map();
mkdirSync("test-results", { recursive: true });

globalThis.fetch = async (input, init) => {
  const url = new URL(typeof input === "string" ? input : (input.url ?? input));
  if (url.hostname === "api.resend.com") {
    const body = JSON.parse(init.body);
    if (body.text.includes("Name: Fail"))
      return new Response("{}", { status: 500 });
    appendFileSync(
      "test-results/outbox.jsonl",
      JSON.stringify({ key: init.headers["Idempotency-Key"], ...body }) + "\n",
    );
    return Response.json({ id: "mock" });
  }
  if (url.hostname === "redis.test") {
    const [[, key]] = JSON.parse(init.body);
    counts.set(key, (counts.get(key) ?? 0) + 1);
    return Response.json([{ result: counts.get(key) }, { result: 1 }]);
  }
  return realFetch(input, init);
};

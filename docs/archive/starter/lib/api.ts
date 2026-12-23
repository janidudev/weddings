import { createHash } from "node:crypto";
import { demo, redis, prefix } from "./store";
export const reply = (body: unknown, status = 200) =>
  Response.json(body, {
    status,
    headers: { "Cache-Control": "private, no-store" },
  });
export const fail = (status: number) => reply({ error: status }, status);
const digest = (s: string) => createHash("sha256").update(s).digest();
export async function body(r: Request) {
  if (
    r.headers.get("content-type")?.split(";")[0] !== "application/json" ||
    !r.body
  )
    return null;
  const reader = r.body.getReader(),
    chunks = [];
  let size = 0;
  for (;;) {
    const { value, done } = await reader.read();
    if (done) break;
    size += value.byteLength;
    if (size > 16384) {
      await reader.cancel();
      return null;
    }
    chunks.push(value);
  }
  try {
    return JSON.parse(Buffer.concat(chunks).toString());
  } catch {
    return null;
  }
}
export async function limit(r: Request) {
  if (demo) return true;
  const cache = redis();
  if (!cache || !process.env.CACHE_NAMESPACE)
    throw Error("Redis configuration required");
  const ip = process.env.VERCEL
    ? r.headers.get("x-forwarded-for")?.split(",")[0].trim()
    : "local";
  if (!ip) return false;
  const key =
    prefix +
    ":form:" +
    Math.floor(Date.now() / 60000) +
    ":" +
    digest(ip).toString("hex");
  const [n] = await cache
    .multi()
    .incr(key)
    .expire(key, 120)
    .exec<[number, number]>();
  return n <= 10;
}

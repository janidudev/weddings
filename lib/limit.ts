import "server-only";
import { createHash } from "node:crypto";
import { Redis } from "@upstash/redis";
import { deliveryMode } from "./mail.ts";

const attemptsPerMinute = 10;
const previewAttemptsPerMinute = 60;
const maxTracked = 500;
const local = new Map<string, number>();

/** Bounded in-process counter. Used only while nothing is being sent. */
export function allowLocally(client: string, now = Date.now()) {
  const minute = Math.floor(now / 60_000);
  const key = `${minute}:${client}`;
  if (!local.has(key) && local.size >= maxTracked) local.clear();
  const count = (local.get(key) ?? 0) + 1;
  local.set(key, count);
  return count <= previewAttemptsPerMinute;
}

/** False means over the limit. Throws when live limiting is unavailable. */
export async function limit(request: Request) {
  const client = process.env.VERCEL
    ? request.headers.get("x-forwarded-for")?.split(",")[0].trim()
    : "local";
  if (!client) return false;
  if (deliveryMode() === "preview") return allowLocally(client);

  const { UPSTASH_REDIS_REST_URL, UPSTASH_REDIS_REST_TOKEN, CACHE_NAMESPACE } =
    process.env;
  if (!UPSTASH_REDIS_REST_URL || !UPSTASH_REDIS_REST_TOKEN || !CACHE_NAMESPACE)
    throw Error("Rate limiting is not configured");
  const redis = new Redis({
    url: UPSTASH_REDIS_REST_URL,
    token: UPSTASH_REDIS_REST_TOKEN,
    retry: false,
    signal: () => AbortSignal.timeout(1500),
  });
  // Addresses are hashed and expire after two minutes.
  const digest = createHash("sha256").update(client).digest("hex");
  const key = `${CACHE_NAMESPACE}:form:${Math.floor(Date.now() / 60_000)}:${digest}`;
  const [count] = await redis
    .multi()
    .incr(key)
    .expire(key, 120)
    .exec<[number, number]>();
  return count <= attemptsPerMinute;
}

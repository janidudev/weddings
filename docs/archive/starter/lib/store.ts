import "server-only";
import { neon } from "@neondatabase/serverless";
import { Redis } from "@upstash/redis";
import { readFileSync } from "node:fs";
import type { DatabaseSync } from "node:sqlite";
import { offers } from "./site";
import type { Service } from "./catalog";
export const demo =
  process.env.DEMO_MODE === "1" &&
  !process.env.VERCEL &&
  !process.env.DATABASE_URL;
let local: DatabaseSync | undefined;
type Value = string | number;
export async function query<T>(sql: string, args: Value[] = []): Promise<T[]> {
  if (demo) {
    if (!local) {
      const sqlite = process.getBuiltinModule(
        "node:sqlite",
      ) as typeof import("node:sqlite");
      local = new sqlite.DatabaseSync("demo.sqlite");
      local.exec(
        "PRAGMA busy_timeout=5000;" + readFileSync("schema.sql", "utf8"),
      );
    }
    return local.prepare(sql.replace(/\$\d+/g, "?")).all(...args) as T[];
  }
  if (!process.env.DATABASE_URL)
    throw Error("Set DATABASE_URL or enable local demo mode");
  return (await neon(process.env.DATABASE_URL).query(sql, args, {
    fetchOptions: { signal: AbortSignal.timeout(6500) },
  })) as T[];
}

export async function service(slug: string): Promise<Service | undefined> {
  const base = offers.find((o) => o.slug === slug);
  if (!base) return;
  const [override] = await query<{ description: string; revision: number }>(
    "SELECT description,revision FROM services WHERE slug=$1",
    [slug],
  );
  return override ? { ...base, ...override } : { ...base, revision: 0 };
}
export type Lead = {
  id: string;
  service: string;
  email: string;
  message: string;
  created: number;
};
export async function receive(e: Omit<Lead, "created">) {
  const rows = await query<{ id: string }>(
    "INSERT INTO enquiries(id,service,email,message,created) VALUES($1,$2,$3,$4,$5) ON CONFLICT(id) DO NOTHING RETURNING id",
    [e.id, e.service, e.email, e.message, Date.now()],
  );
  if (rows.length) return true;
  return !!(
    await query(
      "SELECT id FROM enquiries WHERE id=$1 AND service=$2 AND email=$3 AND message=$4",
      [e.id, e.service, e.email, e.message],
    )
  ).length;
}
export function redis() {
  if (
    process.env.UPSTASH_REDIS_REST_URL &&
    process.env.UPSTASH_REDIS_REST_TOKEN
  )
    return Redis.fromEnv({
      retry: false,
      signal: () => AbortSignal.timeout(600),
    });
}
export const prefix = process.env.CACHE_NAMESPACE || "demo-local";

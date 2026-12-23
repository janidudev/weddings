import { z } from "zod";
import { body, fail, limit, reply } from "@/lib/api";
import { receive } from "@/lib/store";
import { slugs } from "@/lib/catalog";
const input = z
  .object({
    id: z.uuid(),
    email: z.string().trim().max(254).email(),
    service: z.enum(slugs),
    message: z.string().trim().min(5).max(2000),
  })
  .strict();
export async function POST(r: Request) {
  try {
    if (!(await limit(r))) return fail(429);
    const parsed = input.safeParse(await body(r));
    if (!parsed.success) return fail(400);
    if (!(await receive(parsed.data))) return fail(409);
    return reply({ id: parsed.data.id });
  } catch {
    console.error("Enquiry persistence or rate limiter failed");
    return fail(503);
  }
}

import { readJson, reply } from "@/lib/api";
import { enquirySchema, fieldErrors } from "@/lib/enquiry";
import { limit } from "@/lib/limit";
import { deliver } from "@/lib/mail";

export async function POST(request: Request) {
  try {
    if (!(await limit(request))) return reply({ error: "rate_limited" }, 429);
    const parsed = enquirySchema.safeParse(await readJson(request));
    if (!parsed.success)
      return reply(
        { error: "invalid", fields: fieldErrors(parsed.error) },
        400,
      );
    if (parsed.data.reference) return reply({ error: "rejected" }, 422);
    const mode = await deliver(parsed.data);
    return reply({ status: mode, id: parsed.data.id });
  } catch (error) {
    // Log the cause only. Enquiry contents are never logged.
    console.error(
      "Enquiry not delivered:",
      error instanceof Error ? error.message : "unknown error",
    );
    return reply({ error: "unavailable" }, 503);
  }
}

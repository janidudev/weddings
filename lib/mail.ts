import "server-only";
import type { Enquiry } from "./enquiry.ts";
import { eventLabel } from "./enquiry-options.ts";
import { isLiveStage } from "./stage.ts";

export type DeliveryMode = "preview" | "test" | "live";
type Env = NodeJS.ProcessEnv;

/**
 * preview never contacts a mail provider. Live delivery needs a live site, so
 * a preview deployment that inherits production settings still sends nothing.
 */
export function deliveryMode(env: Env = process.env): DeliveryMode {
  if (env.ENQUIRY_DELIVERY === "test") return "test";
  if (env.ENQUIRY_DELIVERY === "live" && isLiveStage(env)) return "live";
  return "preview";
}

const clean = (value: string) =>
  value.replace(/[\u0000-\u001f\u007f]+/g, " ").trim();

export function composeMessage(enquiry: Enquiry) {
  const label = eventLabel(enquiry.eventType);
  const blank = "Not given";
  return {
    subject: clean(`Website enquiry: ${label}, ${enquiry.name}`).slice(0, 180),
    text: [
      `Name: ${enquiry.name}`,
      `Email: ${enquiry.email}`,
      `Phone: ${enquiry.phone}`,
      `Event: ${label}`,
      `Preferred date: ${enquiry.date || "Not decided"}`,
      `Venue or location: ${enquiry.venue || blank}`,
      `Estimated guests: ${enquiry.guests || blank}`,
      `Estimated budget (LKR): ${enquiry.budget || blank}`,
      "",
      "Message:",
      enquiry.message || blank,
      "",
      "The sender agreed to be contacted about this enquiry.",
      `Reference: ${enquiry.id}`,
    ].join("\n"),
  };
}

/** Resolves only once the provider accepts the message. Throws otherwise. */
export async function deliver(
  enquiry: Enquiry,
  env: Env = process.env,
  send: typeof fetch = fetch,
): Promise<DeliveryMode> {
  const mode = deliveryMode(env);
  if (mode === "preview") {
    if (isLiveStage(env)) throw Error("Enquiry delivery is not configured");
    return mode;
  }
  const to = mode === "test" ? env.ENQUIRY_TEST_TO : env.ENQUIRY_TO;
  if (!env.RESEND_API_KEY || !env.ENQUIRY_FROM || !to)
    throw Error("Enquiry delivery is not configured");

  const { subject, text } = composeMessage(enquiry);
  const response = await send("https://api.resend.com/emails", {
    method: "POST",
    headers: {
      Authorization: `Bearer ${env.RESEND_API_KEY}`,
      "Content-Type": "application/json",
      "Idempotency-Key": enquiry.id,
    },
    body: JSON.stringify({
      from: env.ENQUIRY_FROM,
      to: [to],
      reply_to: clean(enquiry.email),
      subject: mode === "test" ? `[Test] ${subject}` : subject,
      text,
    }),
    signal: AbortSignal.timeout(8000),
  });
  if (!response.ok) throw Error(`Mail provider returned ${response.status}`);
  return mode;
}

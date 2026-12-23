/**
 * Shared by the form and the API. The form loads this file on first use, so
 * keep anything needed for the first render in enquiry-options.ts.
 */
import * as z from "zod/mini";
import { eventValues, todayInSriLanka } from "./enquiry-options.ts";

function isCalendarDate(value: string) {
  if (!/^\d{4}-\d{2}-\d{2}$/.test(value)) return false;
  const date = new Date(`${value}T00:00:00Z`);
  return !Number.isNaN(date.getTime()) && date.toISOString().startsWith(value);
}

const singleLine = /^[^\u0000-\u001f\u007f]*$/;

const line = (max: number, tooLong: string) =>
  z
    .string()
    .check(
      z.trim(),
      z.maxLength(max, tooLong),
      z.regex(singleLine, "Use a single line of text."),
    );

export const enquirySchema = z.strictObject({
  id: z.uuid(),
  name: z
    .string()
    .check(
      z.trim(),
      z.minLength(1, "Enter your name."),
      z.maxLength(100, "Keep your name under 100 characters."),
      z.regex(singleLine, "Use a single line of text."),
    ),
  email: z
    .string()
    .check(
      z.trim(),
      z.minLength(1, "Enter your email address."),
      z.maxLength(254, "Keep your email under 254 characters."),
      z.regex(z.regexes.email, "Enter an email address like name@example.com."),
    ),
  phone: z
    .string()
    .check(
      z.trim(),
      z.minLength(1, "Enter your phone number."),
      z.regex(
        /^(?=(?:\D*\d){7,15}\D*$)\+?[\d\s().-]{7,30}$/,
        "Enter a phone number with 7 to 15 digits, such as +94 70 000 0000.",
      ),
    ),
  eventType: z.enum(eventValues, "Choose the type of event."),
  date: z.string().check(
    z.refine((v) => v === "" || isCalendarDate(v), "Enter a full, valid date."),
    z.refine(
      (v) => !isCalendarDate(v) || v >= todayInSriLanka(),
      "Choose today or a later date.",
    ),
  ),
  venue: line(200, "Keep the venue under 200 characters."),
  guests: z
    .string()
    .check(
      z.trim(),
      z.regex(
        /^(?:[1-9]\d{0,4})?$/,
        "Enter a whole number of guests, such as 150.",
      ),
    ),
  budget: line(80, "Keep the budget under 80 characters."),
  message: z
    .string()
    .check(
      z.trim(),
      z.maxLength(2000, "Keep your message under 2,000 characters."),
    ),
  consent: z.literal(true, "Tick this box so we can reply to you."),
  /** Honeypot. People never see it, so it must be empty. */
  reference: z.string().check(z.maxLength(200)),
});

export type Enquiry = z.infer<typeof enquirySchema>;
export type EnquiryField = Exclude<keyof Enquiry, "id" | "reference">;
export type FieldErrors = Partial<Record<EnquiryField, string>>;

/** First message for each field, in form order. */
export function fieldErrors(error: {
  issues: readonly { path: readonly PropertyKey[]; message: string }[];
}): FieldErrors {
  const errors: FieldErrors = {};
  for (const issue of error.issues) {
    const field = issue.path[0] as EnquiryField;
    if (field) errors[field] ??= issue.message;
  }
  return errors;
}

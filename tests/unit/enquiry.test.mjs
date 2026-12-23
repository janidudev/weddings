import assert from "node:assert/strict";
import { test } from "node:test";
import { enquirySchema, fieldErrors } from "../../lib/enquiry.ts";
import { isEventType, todayInSriLanka } from "../../lib/enquiry-options.ts";

const valid = {
  id: "0b0d1b7e-7a51-4d8e-9d55-0d2f3f4c1a11",
  name: "Test Person",
  email: "test@example.com",
  phone: "+94 70 000 0000",
  eventType: "wedding-planning",
  date: "",
  venue: "",
  guests: "",
  budget: "",
  message: "",
  consent: true,
  reference: "",
};
const errorsFor = (change) => {
  const result = enquirySchema.safeParse({ ...valid, ...change });
  return result.success ? {} : fieldErrors(result.error);
};

test("accepts required fields with every optional field blank", () => {
  assert.deepEqual(errorsFor({}), {});
});

test("accepts complete details and trims text", () => {
  const result = enquirySchema.parse({
    ...valid,
    name: "  Néla O'Brien-பிரியா ",
    date: todayInSriLanka(),
    venue: "Galle",
    guests: "150",
    budget: "2,000,000 to 3,000,000",
    message: "First line\nSecond line",
  });
  assert.equal(result.name, "Néla O'Brien-பிரியா");
  assert.equal(result.message, "First line\nSecond line");
});

test("rejects each missing required field", () => {
  for (const [field, value] of [
    ["name", "   "],
    ["email", ""],
    ["phone", ""],
    ["eventType", ""],
    ["consent", false],
  ])
    assert.ok(errorsFor({ [field]: value })[field], field);
});

test("rejects bad formats and values over the limits", () => {
  for (const [field, value] of [
    ["name", "x".repeat(101)],
    ["name", "Line\nbreak"],
    ["email", "not-an-email"],
    ["email", `${"a".repeat(250)}@example.com`],
    ["phone", "123"],
    ["phone", "call me maybe"],
    ["phone", "1".repeat(16)],
    ["eventType", "free-tickets"],
    ["guests", "-5"],
    ["guests", "0"],
    ["guests", "1.5"],
    ["venue", "x".repeat(201)],
    ["budget", "x".repeat(81)],
    ["message", "x".repeat(2001)],
    ["date", "2027-02-30"],
    ["date", "30/12/2027"],
    ["date", "2020-01-01"],
  ])
    assert.ok(errorsFor({ [field]: value })[field], `${field}: ${value}`);
});

test("rejects unknown fields and non-objects", () => {
  assert.equal(
    enquirySchema.safeParse({ ...valid, to: "a@b.c" }).success,
    false,
  );
  assert.equal(enquirySchema.safeParse(null).success, false);
  assert.equal(enquirySchema.safeParse([]).success, false);
});

test("uses the Sri Lankan calendar date, five and a half hours ahead", () => {
  assert.equal(todayInSriLanka(new Date("2027-01-01T18:29:00Z")), "2027-01-01");
  assert.equal(todayInSriLanka(new Date("2027-01-01T18:31:00Z")), "2027-01-02");
});

test("only accepts known event types from the address bar", () => {
  assert.equal(isEventType("corporate-events"), true);
  assert.equal(isEventType("<script>"), false);
  assert.equal(isEventType(null), false);
});

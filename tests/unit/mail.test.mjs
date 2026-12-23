import assert from "node:assert/strict";
import { test } from "node:test";
import { allowLocally } from "../../lib/limit.ts";
import { composeMessage, deliver, deliveryMode } from "../../lib/mail.ts";
import { isLiveStage } from "../../lib/stage.ts";

const enquiry = {
  id: "0b0d1b7e-7a51-4d8e-9d55-0d2f3f4c1a11",
  name: "Test Person",
  email: "test@example.com",
  phone: "+94 70 000 0000",
  eventType: "corporate-events",
  date: "",
  venue: "",
  guests: "",
  budget: "",
  message: "<b>Hello</b>",
  consent: true,
  reference: "",
};
const live = {
  SITE_STAGE: "live",
  ENQUIRY_DELIVERY: "live",
  RESEND_API_KEY: "re_dummy",
  ENQUIRY_FROM: "Site <site@example.com>",
  ENQUIRY_TO: "owner@example.com",
  ENQUIRY_TEST_TO: "tester@example.com",
};
const recorder = (status = 200) => {
  const calls = [];
  const send = async (url, init) => {
    calls.push({ url, ...init, body: JSON.parse(init.body) });
    return new Response("{}", { status });
  };
  return { calls, send };
};

test("preview is the default and never contacts the provider", async () => {
  const { calls, send } = recorder();
  assert.equal(await deliver(enquiry, {}, send), "preview");
  assert.equal(calls.length, 0);
});

test("a preview site cannot send live, even with live settings", async () => {
  const { calls, send } = recorder();
  for (const env of [
    { ...live, SITE_STAGE: "preview" },
    { ...live, VERCEL_ENV: "preview" },
  ])
    assert.equal(await deliver(enquiry, env, send), "preview");
  assert.equal(calls.length, 0);
  assert.equal(
    isLiveStage({ SITE_STAGE: "live", VERCEL_ENV: "production" }),
    true,
  );
});

test("live delivery uses fixed addresses and an idempotency key", async () => {
  const { calls, send } = recorder();
  assert.equal(await deliver(enquiry, live, send), "live");
  assert.equal(calls.length, 1);
  assert.equal(calls[0].url, "https://api.resend.com/emails");
  assert.equal(calls[0].headers["Idempotency-Key"], enquiry.id);
  assert.deepEqual(calls[0].body.to, ["owner@example.com"]);
  assert.equal(calls[0].body.from, live.ENQUIRY_FROM);
  assert.equal(calls[0].body.reply_to, enquiry.email);
  assert.equal("html" in calls[0].body, false);
});

test("test delivery only uses the test address", async () => {
  const { calls, send } = recorder();
  const env = { ...live, SITE_STAGE: "preview", ENQUIRY_DELIVERY: "test" };
  assert.equal(deliveryMode(env), "test");
  await deliver(enquiry, env, send);
  assert.deepEqual(calls[0].body.to, ["tester@example.com"]);
  assert.match(calls[0].body.subject, /^\[Test\]/);
});

test("fails when configuration is missing or the provider refuses", async () => {
  const { calls, send } = recorder();
  for (const key of ["RESEND_API_KEY", "ENQUIRY_FROM", "ENQUIRY_TO"])
    await assert.rejects(deliver(enquiry, { ...live, [key]: "" }, send));
  await assert.rejects(deliver(enquiry, { SITE_STAGE: "live" }, send));
  assert.equal(calls.length, 0);
  for (const status of [401, 409, 422, 429, 500])
    await assert.rejects(deliver(enquiry, live, recorder(status).send));
  await assert.rejects(
    deliver(enquiry, live, async () => {
      throw new TypeError("network down");
    }),
  );
});

test("subject cannot carry extra headers", () => {
  const { subject } = composeMessage({
    ...enquiry,
    name: "Eve\r\nBcc: everyone@example.com",
  });
  assert.doesNotMatch(subject, /[\r\n]/);
});

test("local limiter blocks repeated attempts and resets each minute", () => {
  const now = 1_800_000_000_000;
  let allowed = 0;
  for (let i = 0; i < 80; i++) allowed += allowLocally("a", now) ? 1 : 0;
  assert.equal(allowed, 60);
  assert.equal(allowLocally("b", now), true);
  assert.equal(allowLocally("a", now + 60_000), true);
});

"use client";

import Link from "next/link";
import { useEffect, useRef, useState } from "react";
import { flushSync } from "react-dom";
import type { EnquiryField, FieldErrors } from "@/lib/enquiry";
import {
  eventTypes,
  isEventType,
  todayInSriLanka,
} from "@/lib/enquiry-options";

type Rules = typeof import("@/lib/enquiry");
type Popovers = typeof import("./form-popovers");

type Props = { phone: { label: string; href: string }; email: string };
type Sent = "preview" | "test" | "live";
type Problem = "rate_limited" | "rejected" | "unavailable" | "offline";

const fieldOrder: { name: EnquiryField; label: string }[] = [
  { name: "name", label: "Full name" },
  { name: "email", label: "Email" },
  { name: "phone", label: "Phone" },
  { name: "eventType", label: "Type of event" },
  { name: "date", label: "Preferred date" },
  { name: "venue", label: "Venue or location" },
  { name: "guests", label: "Estimated guests" },
  { name: "budget", label: "Estimated budget" },
  { name: "message", label: "Anything else we should know" },
  { name: "consent", label: "Permission to contact you" },
];

const problems: Record<Problem, string> = {
  rate_limited:
    "There have been several attempts in the last minute. Wait a moment, then try again.",
  rejected: "We could not accept this enquiry through the form.",
  unavailable: "Your enquiry was not sent because our form is unavailable.",
  offline:
    "We could not confirm that your enquiry was sent. Check your connection and try again. The same details will not be sent twice.",
};

const confirmations: Record<Sent, { heading: string; text: string }> = {
  live: {
    heading: "Your enquiry has been sent",
    text: "Thank you. JADE will reply using the contact details you gave. Your date is not reserved until the team confirms it with you.",
  },
  test: {
    heading: "Test enquiry sent",
    text: "This went to the configured test address. It was not sent to JADE.",
  },
  preview: {
    heading: "Preview only. Nothing was sent.",
    text: "Your details passed every check, but this preview does not deliver messages. To reach JADE now, please call or email.",
  },
};

function readForm(form: HTMLFormElement) {
  const data = new FormData(form);
  const text = (name: string) => String(data.get(name) ?? "");
  return {
    name: text("name"),
    email: text("email"),
    phone: text("phone"),
    eventType: text("eventType"),
    date: text("date"),
    venue: text("venue"),
    guests: text("guests"),
    budget: text("budget"),
    message: text("message"),
    consent: data.get("consent") === "on",
    reference: text("reference"),
  };
}

function check(form: HTMLFormElement, id: string, rules: Rules | null) {
  const result = rules?.enquirySchema.safeParse({ ...readForm(form), id });
  const errors: FieldErrors =
    rules && result?.error ? rules.fieldErrors(result.error) : {};
  const date = form.elements.namedItem("date") as HTMLInputElement;
  if (date.validity.badInput) errors.date = "Enter a full, valid date.";
  return errors;
}

export function EnquiryForm({ phone, email }: Props) {
  const form = useRef<HTMLFormElement>(null);
  const summary = useRef<HTMLDivElement>(null);
  const confirmation = useRef<HTMLDivElement>(null);
  const busy = useRef(false);
  const attempt = useRef({ body: "", id: "" });
  const rules = useRef<Rules | null>(null);
  const popovers = useRef<Popovers | null>(null);
  const [errors, setErrors] = useState<FieldErrors>({});
  const [submitted, setSubmitted] = useState(false);
  const [pending, setPending] = useState(false);
  const [problem, setProblem] = useState<Problem | null>(null);
  const [sent, setSent] = useState<Sent | null>(null);
  const [open, setOpen] = useState<"event" | "date" | null>(null);
  const [vals, setVals] = useState({ event: "", date: "", min: "" });

  useEffect(() => {
    const els = form.current?.elements;
    if (!els) return;
    const req = new URLSearchParams(window.location.search).get("event");
    const sel = els.namedItem("eventType") as HTMLSelectElement;
    const today = todayInSriLanka();
    (els.namedItem("date") as HTMLInputElement).min = today;
    if (isEventType(req) && !sel.value) sel.value = req;
    setVals({ event: sel.value, date: "", min: today });
  }, []);

  const failed = fieldOrder.filter(({ name }) => errors[name]);

  useEffect(() => {
    if (sent) confirmation.current?.focus();
  }, [sent]);

  async function loadRules() {
    try {
      rules.current ??= await import("@/lib/enquiry");
    } catch {
      // Server applies the same rules.
    }
  }

  async function toggle(kind: "event" | "date") {
    if (open === kind) return setOpen(null);
    const els = form.current?.elements;
    const dateEl = els?.namedItem("date") as HTMLInputElement | null;
    if (els)
      setVals({
        event: (els.namedItem("eventType") as HTMLSelectElement).value,
        date: dateEl?.value ?? "",
        min: dateEl?.min ?? "",
      });
    try {
      popovers.current ??= await import("./form-popovers");
      setOpen(kind);
    } catch {
      if (kind === "date") dateEl?.showPicker?.();
    }
  }

  function setField(name: "eventType" | "date", value: string) {
    const el = form.current?.elements.namedItem(name) as
      | HTMLInputElement
      | HTMLSelectElement
      | null;
    if (el) el.value = value;
    setVals((v) => ({ ...v, [name === "date" ? "date" : "event"]: value }));
    recheck();
  }

  function showErrors(next: FieldErrors) {
    flushSync(() => {
      setErrors(next);
      setProblem(null);
    });
    summary.current?.focus();
  }

  async function submit(event: React.FormEvent<HTMLFormElement>) {
    event.preventDefault();
    if (busy.current) return;
    const element = event.currentTarget;
    setSubmitted(true);
    setOpen(null);

    const body = JSON.stringify(readForm(element));
    if (attempt.current.body !== body)
      attempt.current = { body, id: crypto.randomUUID() };
    const { id } = attempt.current;

    busy.current = true;
    await loadRules();
    const found = check(element, id, rules.current);
    if (Object.keys(found).length) {
      busy.current = false;
      return showErrors(found);
    }

    setErrors({});
    setProblem(null);
    setPending(true);
    try {
      const response = await fetch("/api/enquiries", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ ...JSON.parse(body), id }),
        signal: AbortSignal.timeout(15_000),
      });
      const result = await response.json();
      if (response.ok && result.id === id) return setSent(result.status);
      if (result.fields && Object.keys(result.fields).length)
        return showErrors(result.fields);
      setProblem(result.error in problems ? result.error : "unavailable");
    } catch {
      setProblem("offline");
    } finally {
      busy.current = false;
      setPending(false);
    }
  }

  function recheck() {
    if (!submitted || !form.current || !rules.current) return;
    const id = attempt.current.id || crypto.randomUUID();
    setErrors(check(form.current, id, rules.current));
  }

  const contactLinks = (
    <>
      <a href={phone.href} className="prose-link whitespace-nowrap">
        {phone.label}
      </a>{" "}
      or{" "}
      <a
        href={`mailto:${email}`}
        className="prose-link inline-block wrap-anywhere"
      >
        {email}
      </a>
    </>
  );

  if (sent)
    return (
      <div
        ref={confirmation}
        tabIndex={-1}
        role="status"
        data-state={`sent-${sent}`}
        className={`mt-8 border-t-2 pt-8 outline-none ${sent === "live" ? "border-success" : "border-champagne"}`}
      >
        <h3 className="text-h2 text-brand">{confirmations[sent].heading}</h3>
        <p className="measure mt-4 text-lead text-muted">
          {confirmations[sent].text}
        </p>
        <p className="mt-6">You can also reach us at {contactLinks}.</p>
        <Link href="/services" className="text-link mt-6">
          Back to our services
        </Link>
      </div>
    );

  const field = (name: EnquiryField, hint = false) => ({
    id: `enquiry-${name}`,
    name,
    "aria-invalid": errors[name] ? true : undefined,
    "aria-describedby":
      [errors[name] && `${name}-error`, hint && `${name}-hint`]
        .filter(Boolean)
        .join(" ") || undefined,
  });

  const P = popovers.current;

  return (
    <form
      ref={form}
      onSubmit={submit}
      onFocus={loadRules}
      onBlur={recheck}
      onChange={recheck}
      noValidate
      className="mt-6"
      aria-busy={pending}
    >
      <p className="text-label text-muted">
        We need the fields marked “required”. Leave anything else blank if you
        have not decided.
      </p>

      {failed.length > 0 && (
        <div
          ref={summary}
          tabIndex={-1}
          role="alert"
          className="mt-6 border border-error bg-surface p-5 outline-none"
        >
          <p className="font-semibold text-error">
            Please check {failed.length === 1 ? "this field" : "these fields"}:
          </p>
          <ul className="mt-1">
            {failed.map(({ name, label }) => (
              <li key={name}>
                <a
                  href={`#enquiry-${name}`}
                  className="prose-link inline-block py-1 text-label"
                  onClick={(event) => {
                    event.preventDefault();
                    document.getElementById(`enquiry-${name}`)?.focus();
                  }}
                >
                  {label}
                </a>
              </li>
            ))}
          </ul>
        </div>
      )}

      <div className="mt-8 grid gap-x-6 gap-y-7 sm:grid-cols-2">
        <Field name="name" label="Full name" required error={errors.name} wide>
          <input
            {...field("name")}
            className="field"
            autoComplete="name"
            maxLength={100}
            required
          />
        </Field>
        <Field name="email" label="Email" required error={errors.email}>
          <input
            {...field("email")}
            className="field"
            type="email"
            autoComplete="email"
            maxLength={254}
            required
          />
        </Field>
        <Field name="phone" label="Phone" required error={errors.phone}>
          <input
            {...field("phone")}
            className="field"
            type="tel"
            autoComplete="tel"
            maxLength={30}
            required
          />
        </Field>
        <Field
          name="eventType"
          label="Type of event"
          required
          error={errors.eventType}
        >
          <div className="relative" data-select-control="true">
            <select
              {...field("eventType")}
              className="field field-select"
              defaultValue=""
              required
              onMouseDown={(e) => {
                e.preventDefault();
                e.currentTarget.focus();
                void toggle("event");
              }}
              onKeyDown={(e) => {
                if ([" ", "Enter", "ArrowDown"].includes(e.key)) {
                  e.preventDefault();
                  void toggle("event");
                }
              }}
              onChange={(e) => setVals((v) => ({ ...v, event: e.target.value }))}
            >
              <option value="" disabled>
                Choose one
              </option>
              {eventTypes.map((type) => (
                <option key={type.value} value={type.value}>
                  {type.label}
                </option>
              ))}
            </select>
            <span
              aria-hidden="true"
              className={`icon-chevron pointer-events-none absolute inset-y-px right-px w-11 transition-transform duration-200 ${open === "event" ? "rotate-180" : ""}`}
            />
            {open === "event" && P && (
              <P.SelectPopover
                value={vals.event}
                onSelect={(v) => setField("eventType", v)}
                onClose={() => setOpen(null)}
              />
            )}
          </div>
        </Field>
        <Field name="date" label="Preferred date" error={errors.date}>
          <div className="relative" data-date-control="true">
            <input
              {...field("date")}
              className="field field-date"
              type="date"
              data-empty={!vals.date || undefined}
              onChange={(e) => setVals((v) => ({ ...v, date: e.target.value }))}
            />
            <button
              type="button"
              aria-label="Open calendar"
              aria-haspopup="dialog"
              aria-expanded={open === "date"}
              onClick={() => void toggle("date")}
              className="icon-calendar absolute inset-y-px right-px w-11 transition-colors hover:bg-surface-warm"
            />
            {open === "date" && P && (
              <P.DatePopover
                value={vals.date}
                min={vals.min}
                onSelect={(iso) => setField("date", iso)}
                onClose={() => setOpen(null)}
              />
            )}
          </div>
        </Field>
        <Field name="venue" label="Venue or location" error={errors.venue} wide>
          <input {...field("venue")} className="field" maxLength={200} />
        </Field>
        <Field name="guests" label="Estimated guests" error={errors.guests}>
          <input
            {...field("guests")}
            className="field"
            inputMode="numeric"
            maxLength={6}
          />
        </Field>
        <Field
          name="budget"
          label="Estimated budget (LKR)"
          error={errors.budget}
          hint="A rough figure or range is fine."
        >
          <input {...field("budget", true)} className="field" maxLength={80} />
        </Field>
        <Field
          name="message"
          label="Anything else we should know"
          error={errors.message}
          wide
        >
          <textarea
            {...field("message")}
            className="field"
            rows={5}
            maxLength={2000}
          />
        </Field>
        <div className="border-t border-line pt-6 sm:col-span-2">
          <div className="flex items-start gap-3.5">
            <input
              {...field("consent")}
              type="checkbox"
              required
              className="mt-0.5 size-6 flex-none accent-brand"
            />
            <label htmlFor="enquiry-consent" className="text-label text-ink/90">
              JADE may contact me about this enquiry (required). Your details
              are handled as described in our{" "}
              <Link href="/privacy" className="prose-link">
                privacy notice
              </Link>
              .
            </label>
          </div>
          <FieldError name="consent" message={errors.consent} />
        </div>
      </div>

      <div className="absolute -left-[9999px]" aria-hidden="true">
        <label>
          Leave this empty
          <input name="reference" tabIndex={-1} autoComplete="off" />
        </label>
      </div>

      {problem && (
        <div
          role="alert"
          data-state="problem"
          className="mt-8 border border-error bg-surface p-5"
        >
          <p className="font-semibold text-error">{problems[problem]}</p>
          <p className="mt-1">
            Your answers are still here. You can also reach us at {contactLinks}
            .
          </p>
        </div>
      )}

      <button
        type="submit"
        aria-disabled={pending}
        className="btn mt-9 min-w-52 max-sm:w-full"
      >
        {pending ? "Sending your enquiry" : "Send enquiry"}
      </button>
      <p role="status" className="sr-only">
        {pending ? "Sending your enquiry" : ""}
      </p>
    </form>
  );
}

type FieldProps = {
  name: EnquiryField;
  label: string;
  error?: string;
  hint?: string;
  required?: boolean;
  wide?: boolean;
  children: React.ReactNode;
};

function Field(props: FieldProps) {
  const { name, label, error, hint, required, wide, children } = props;
  return (
    <div className={wide ? "sm:col-span-2" : ""}>
      <label
        htmlFor={`enquiry-${name}`}
        className="field-label"
      >
        {label}
        {required && (
          <span className="field-req">
            (required)
          </span>
        )}
      </label>
      {children}
      {hint && (
        <p id={`${name}-hint`} className="mt-1.5 text-caption text-muted">
          {hint}
        </p>
      )}
      <FieldError name={name} message={error} />
    </div>
  );
}

function FieldError({ name, message }: { name: string; message?: string }) {
  if (!message) return null;
  return (
    <p id={`${name}-error`} className="mt-1.5 text-label text-error">
      {message}
    </p>
  );
}

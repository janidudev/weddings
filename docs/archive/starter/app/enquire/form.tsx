"use client";
import { useSearchParams } from "next/navigation";
import { useState, useRef } from "react";
import { offers } from "@/lib/site";
export default function Form() {
  const slug = useSearchParams().get("service");
  const [pending, setPending] = useState(false),
    [status, setStatus] = useState(""),
    [receipt, setReceipt] = useState("");
  const last = useRef({ data: "", id: "" }),
    busy = useRef(false);
  if (receipt)
    return (
      <div role="status">
        <h2>Enquiry received</h2>
        <p>Reference {receipt}</p>
      </div>
    );
  return (
    <form
      onSubmit={async (e) => {
        e.preventDefault();
        if (busy.current) return;
        const fields = Object.fromEntries(new FormData(e.currentTarget)),
          data = JSON.stringify(fields);
        busy.current = true;
        setPending(true);
        setStatus("Sending…");
        try {
          if (last.current.data !== data)
            last.current = { data, id: crypto.randomUUID() };
          const id = last.current.id;
          const response = await fetch("/api/enquiries", {
            method: "POST",
            headers: { "Content-Type": "application/json" },
            body: JSON.stringify({ ...fields, id }),
            signal: AbortSignal.timeout(10000),
          });
          if (response.status === 400)
            return setStatus(
              "Check your email and enter at least five characters.",
            );
          if (response.status === 429)
            return setStatus(
              "Too many attempts. Please wait a minute and retry.",
            );
          if (!response.ok || (await response.json()).id !== id) throw Error();
          setReceipt(id);
        } catch {
          setStatus(
            "Delivery unconfirmed. Retry with the same details to avoid a duplicate.",
          );
        } finally {
          busy.current = false;
          setPending(false);
        }
      }}
    >
      <fieldset disabled={pending}>
        <label>
          Service
          <select name="service" defaultValue={slug || ""} required>
            <option value="">Choose a service</option>
            {offers.map(({ slug: s, category: c, title: t }) => (
              <option key={s} value={s}>
                {c} · {t}
              </option>
            ))}
          </select>
        </label>
        <label>
          Your email
          <input
            type="email"
            autoComplete="email"
            required
            name="email"
            maxLength={254}
          />
        </label>
        <label>
          Tell us about your project
          <textarea
            required
            name="message"
            minLength={5}
            maxLength={2000}
            rows={4}
          />
        </label>
        <button type="submit" aria-busy={pending}>
          {pending ? "Sending…" : "Send enquiry ↗"}
        </button>
      </fieldset>
      <div role="status">{status}</div>
    </form>
  );
}

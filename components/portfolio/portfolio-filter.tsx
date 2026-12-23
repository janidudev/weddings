"use client";

import { useState } from "react";

type Props = { items: { id: string; type: string; card: React.ReactNode }[] };

/** Filters server-rendered cards. Shown only when there is enough to filter. */
export function PortfolioFilter({ items }: Props) {
  const [active, setActive] = useState("All");
  const types = ["All", ...new Set(items.map((item) => item.type))];
  const visible = items.filter(
    (item) => active === "All" || item.type === active,
  );
  return (
    <>
      <div
        role="group"
        aria-label="Filter events by type"
        className="flex flex-wrap gap-x-8 gap-y-2 border-b border-line"
      >
        {types.map((type) => (
          <button
            key={type}
            type="button"
            aria-pressed={active === type}
            onClick={() => setActive(type)}
            className="-mb-px min-h-12 border-b-2 border-transparent font-sans text-micro font-medium tracking-[0.2em] text-muted uppercase transition-colors hover:text-brand aria-pressed:border-brand aria-pressed:text-brand"
          >
            {type}
          </button>
        ))}
      </div>
      <p role="status" className="sr-only">
        {visible.length} {visible.length === 1 ? "event" : "events"} shown
      </p>
      <ul className="mt-14 grid gap-x-12 gap-y-16 md:grid-cols-2">
        {visible.map((item) => (
          <li key={item.id} className="md:even:mt-24">
            {item.card}
          </li>
        ))}
      </ul>
    </>
  );
}

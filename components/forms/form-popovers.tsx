"use client";

import { useEffect, useRef, useState } from "react";
import { eventTypes } from "@/lib/enquiry-options";

function useDismiss(
  ref: React.RefObject<HTMLDivElement | null>,
  attr: string,
  onClose: () => void,
) {
  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") {
        e.preventDefault();
        onClose();
      }
    };
    const onDown = (e: MouseEvent) => {
      const t = e.target as HTMLElement;
      if (ref.current && !ref.current.contains(t) && !t.closest(`[${attr}]`))
        onClose();
    };
    document.addEventListener("keydown", onKey);
    document.addEventListener("mousedown", onDown);
    return () => {
      document.removeEventListener("keydown", onKey);
      document.removeEventListener("mousedown", onDown);
    };
  }, [ref, attr, onClose]);
}

export function SelectPopover({
  value,
  onSelect,
  onClose,
}: {
  value: string;
  onSelect: (value: string) => void;
  onClose: () => void;
}) {
  const menu = useRef<HTMLDivElement>(null);
  useDismiss(menu, "data-select-control", onClose);

  return (
    <div
      ref={menu}
      role="listbox"
      aria-label="Type of event options"
      className="absolute inset-x-0 z-40 mt-1.5 border border-champagne bg-white py-2 shadow-[0_22px_50px_-14px_rgba(21,36,29,0.22)]"
    >
      <p className="border-b border-line px-4 pt-1.5 pb-2.5 font-display-italic text-[1.0625rem] font-medium text-muted italic">
        Select an occasion
      </p>
      <ul className="py-1">
        {eventTypes.map((item) => {
          const selected = value === item.value;
          return (
            <li key={item.value} role="none">
              <button
                type="button"
                role="option"
                aria-selected={selected}
                onClick={() => {
                  onSelect(item.value);
                  onClose();
                }}
                className={`flex w-full items-center justify-between gap-3 px-4 py-3 text-left font-sans text-label font-medium transition-colors ${
                  selected
                    ? "bg-brand font-medium text-white"
                    : "text-ink hover:bg-surface-warm hover:text-brand"
                }`}
              >
                <span>{item.label}</span>
                {selected && (
                  <svg
                    aria-hidden="true"
                    width="14"
                    height="14"
                    viewBox="0 0 14 14"
                    fill="none"
                    className="flex-none text-sage"
                  >
                    <path
                      d="M2.25 7.25L5.5 10.5L11.75 3.75"
                      stroke="currentColor"
                      strokeWidth="1.4"
                      strokeLinecap="square"
                    />
                  </svg>
                )}
              </button>
            </li>
          );
        })}
      </ul>
    </div>
  );
}

const months = [
  "January",
  "February",
  "March",
  "April",
  "May",
  "June",
  "July",
  "August",
  "September",
  "October",
  "November",
  "December",
];
const weekdays = ["Su", "Mo", "Tu", "We", "Th", "Fr", "Sa"];

function parseIso(iso: string) {
  const m = /^(\d{4})-(\d{2})-(\d{2})$/.exec(iso);
  return m ? { y: Number(m[1]), m: Number(m[2]) - 1, d: Number(m[3]) } : null;
}

function toIso(y: number, m: number, d: number) {
  return `${String(y).padStart(4, "0")}-${String(m + 1).padStart(2, "0")}-${String(d).padStart(2, "0")}`;
}

export function DatePopover({
  value,
  min,
  onSelect,
  onClose,
}: {
  value: string;
  min: string;
  onSelect: (iso: string) => void;
  onClose: () => void;
}) {
  const initial = parseIso(value) ?? parseIso(min) ?? {
    y: new Date().getFullYear(),
    m: new Date().getMonth(),
    d: new Date().getDate(),
  };
  const [view, setView] = useState({ y: initial.y, m: initial.m });
  const box = useRef<HTMLDivElement>(null);
  useDismiss(box, "data-date-control", onClose);

  const shift = (delta: number) =>
    setView(({ y, m }) => {
      const d = new Date(y, m + delta, 1);
      return { y: d.getFullYear(), m: d.getMonth() };
    });

  const firstDay = new Date(view.y, view.m, 1).getDay();
  const daysInMonth = new Date(view.y, view.m + 1, 0).getDate();
  const cells: (number | null)[] = [
    ...Array.from({ length: firstDay }, () => null),
    ...Array.from({ length: daysInMonth }, (_, i) => i + 1),
  ];

  const minParsed = parseIso(min);
  const canPrev =
    !minParsed ||
    view.y > minParsed.y ||
    (view.y === minParsed.y && view.m > minParsed.m);

  const navBtn =
    "inline-flex size-7 sm:size-8 items-center justify-center border border-line text-ink transition-colors hover:border-brand hover:bg-surface-warm hover:text-brand disabled:cursor-not-allowed disabled:opacity-30";

  return (
    <div
      ref={box}
      role="dialog"
      aria-label="Choose preferred date"
      className="absolute inset-x-0 z-40 mt-1.5 w-full border border-champagne bg-white p-3.5 shadow-[0_22px_50px_-14px_rgba(21,36,29,0.22)] sm:inset-x-auto sm:right-0 sm:w-[22.5rem] sm:p-5"
    >
      <div className="flex items-center justify-between gap-1.5 pb-3 sm:gap-2 sm:pb-4">
        <div className="flex items-center gap-1">
          <button
            type="button"
            aria-label="Previous year"
            disabled={Boolean(minParsed && view.y <= minParsed.y)}
            onClick={() => shift(-12)}
            className={navBtn}
          >
            <span aria-hidden="true" className="text-caption leading-none">
              «
            </span>
          </button>
          <button
            type="button"
            aria-label="Previous month"
            disabled={!canPrev}
            onClick={() => shift(-1)}
            className={navBtn}
          >
            <span aria-hidden="true" className="text-label leading-none">
              ‹
            </span>
          </button>
        </div>

        <p
          aria-live="polite"
          className="font-display whitespace-nowrap text-[1.125rem] leading-none font-semibold text-brand sm:text-[1.35rem]"
        >
          {months[view.m]}{" "}
          <span className="font-display-italic text-brass italic">
            {view.y}
          </span>
        </p>

        <div className="flex items-center gap-1">
          <button
            type="button"
            aria-label="Next month"
            onClick={() => shift(1)}
            className={navBtn}
          >
            <span aria-hidden="true" className="text-label leading-none">
              ›
            </span>
          </button>
          <button
            type="button"
            aria-label="Next year"
            onClick={() => shift(12)}
            className={navBtn}
          >
            <span aria-hidden="true" className="text-caption leading-none">
              »
            </span>
          </button>
        </div>
      </div>

      <div className="grid grid-cols-7 border-y border-line py-2 text-center">
        {weekdays.map((day) => (
          <span
            key={day}
            className="font-sans text-[0.6875rem] font-semibold tracking-[0.08em] text-brass uppercase sm:text-[0.75rem] sm:tracking-[0.12em]"
          >
            {day}
          </span>
        ))}
      </div>

      <div className="mt-2 grid grid-cols-7 gap-0.5 text-center sm:mt-2.5 sm:gap-1">
        {cells.map((day, idx) => {
          if (day === null) return <span key={`empty-${idx}`} />;
          const iso = toIso(view.y, view.m, day);
          const disabled = Boolean(min && iso < min);
          const selected = value === iso;
          const isToday = min === iso;
          return (
            <button
              key={iso}
              type="button"
              disabled={disabled}
              aria-pressed={selected}
              aria-label={`${day} ${months[view.m]} ${view.y}`}
              onClick={() => {
                onSelect(iso);
                onClose();
              }}
              className={`inline-flex h-8 w-full items-center justify-center font-sans text-[0.875rem] font-medium transition-colors sm:h-9 sm:text-[1rem] ${
                selected
                  ? "bg-brand font-medium text-white"
                  : isToday
                    ? "border border-champagne text-brand hover:bg-surface-warm"
                    : "text-ink hover:bg-surface-warm hover:text-brand"
              } disabled:cursor-not-allowed disabled:text-muted/35 disabled:hover:bg-transparent`}
            >
              {day}
            </button>
          );
        })}
      </div>

      <div className="mt-3 flex items-center justify-between border-t border-line pt-3 sm:mt-4 sm:pt-3.5">
        <button
          type="button"
          onClick={() => {
            onSelect("");
            onClose();
          }}
          className="font-sans text-[0.75rem] font-semibold tracking-[0.16em] text-muted uppercase transition-colors hover:text-brand"
        >
          Clear
        </button>
        <div className="flex items-center gap-4">
          {min && (
            <button
              type="button"
              onClick={() => {
                onSelect(min);
                onClose();
              }}
              className="font-sans text-[0.75rem] font-semibold tracking-[0.16em] text-brass uppercase transition-colors hover:text-brand"
            >
              Today
            </button>
          )}
          <button
            type="button"
            onClick={onClose}
            className="font-sans text-[0.75rem] font-semibold tracking-[0.16em] text-brand uppercase underline decoration-champagne underline-offset-4 hover:text-ink"
          >
            Done
          </button>
        </div>
      </div>
    </div>
  );
}

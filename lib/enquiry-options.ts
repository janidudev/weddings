/** Enquiry choices and dates. No imports, so the form can use it straight away. */
export const eventTypes = [
  { value: "wedding-planning", label: "Wedding planning" },
  { value: "wedding-day-coordination", label: "Wedding day coordination" },
  { value: "pre-wedding-celebrations", label: "Sangeet or pre-wedding event" },
  { value: "corporate-events", label: "Corporate event" },
  { value: "private-celebrations", label: "Private celebration" },
  { value: "other", label: "Something else" },
] as const;

export const eventValues = eventTypes.map((e) => e.value);
type EventValue = (typeof eventTypes)[number]["value"];

export const isEventType = (value: unknown): value is EventValue =>
  eventValues.includes(value as EventValue);

export const eventLabel = (value: string) =>
  eventTypes.find((e) => e.value === value)?.label ?? "Event";

/** Today's calendar date in Sri Lanka, as YYYY-MM-DD. */
export const todayInSriLanka = (now = new Date()) =>
  new Intl.DateTimeFormat("en-CA", {
    timeZone: "Asia/Colombo",
    year: "numeric",
    month: "2-digit",
    day: "2-digit",
  }).format(now);

import { portfolio } from "@/content/portfolio";

export const publishedEvents = portfolio.filter(
  (event) => event.status === "approved",
);

export const getEvent = (slug: string) =>
  publishedEvents.find((event) => event.slug === slug);

/** Others of the same type first, then the rest. */
export const relatedEvents = (slug: string) => {
  const current = getEvent(slug);
  return publishedEvents
    .filter((event) => event.slug !== slug)
    .sort(
      (a, b) =>
        Number(b.type === current?.type) - Number(a.type === current?.type),
    )
    .slice(0, 2);
};

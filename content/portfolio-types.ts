import type { SiteImage } from "./images";

export type EventType =
  "Wedding" | "Pre-wedding" | "Corporate" | "Private celebration";

export type PortfolioEvent = {
  slug: string;
  /** Only "approved" events are ever published. */
  status: "approved" | "pending";
  title: string;
  type: EventType;
  summary: string;
  cover: SiteImage;
  gallery: SiteImage[];
  story: string[];
  role: string[];
  venue?: string;
  location?: string;
  date?: string;
  credits?: { role: string; name: string; href?: string }[];
  testimonial?: { quote: string; name: string };
};

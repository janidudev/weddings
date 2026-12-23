import { images } from "../../content/images";
import type { EventType, PortfolioEvent } from "../../content/portfolio-types";

/** Invented records for testing the templates. Never part of a real build. */
const types: EventType[] = [
  "Wedding",
  "Pre-wedding",
  "Corporate",
  "Wedding",
  "Private celebration",
  "Pre-wedding",
];
const covers = [
  images.mandapAisle,
  images.hennaHands,
  images.ballroom,
  images.sareeBack,
  images.stringLightTable,
  images.gardenDrapes,
];

const approved = types.map<PortfolioEvent>((type, index) => ({
  slug: `fixture-event-${index + 1}`,
  status: "approved",
  title: `Test fixture event ${index + 1}`,
  type,
  summary: "Invented record used to check the portfolio templates.",
  cover: covers[index],
  gallery: [
    covers[index],
    images.gardenReception,
    images.candleTable,
    images.greenLinenTable,
  ],
  story: ["Invented paragraph used to check the event page layout."],
  role: ["Fixture role one", "Fixture role two"],
  // The second event leaves every optional field out.
  ...(index === 1
    ? {}
    : {
        venue: "Fixture venue",
        location: "Fixture location",
        date: "January 2026",
        credits: [{ role: "Photography", name: "Fixture studio" }],
        testimonial: { quote: "Fixture quotation.", name: "Fixture client" },
      }),
}));

export const portfolio: PortfolioEvent[] = [
  ...approved,
  {
    ...approved[0],
    slug: "fixture-pending",
    title: "Pending fixture",
    status: "pending",
  },
];

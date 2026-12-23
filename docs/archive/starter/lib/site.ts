export const site = {
  name: "Forma",
  title: "Brand and web design for small businesses",
  email: "hello@example.com",
  headline: "A clearer identity for your business.",
  description:
    "We design visual identities and websites for independent businesses, from the first sketch to launch.",
  origin: process.env.SITE_URL || "http://localhost:3000",
};
export const offers = [
  {
    slug: "discovery",
    category: "Strategy",
    title: "Discovery workshop",
    description:
      "A working session to define your audience, your offer and the message your homepage needs to communicate.",
  },
  {
    slug: "identity",
    category: "Brand",
    title: "Visual identity",
    description:
      "A practical identity kit with a logo, colour palette and typography that work across digital and printed materials.",
  },
  {
    slug: "website",
    category: "Digital",
    title: "Website design",
    description:
      "A responsive website with a clear path from the first visit to a useful enquiry, plus guidance for future updates.",
  },
] as const;

/** Verified public business details. Sources and status: docs/CONTENT_READINESS.md */
export const site = {
  name: "JADE Events",
  businessName: "JADE Event Planners",
  tagline: "You celebrate. We take care of the details.",
  description:
    "Wedding planning, day coordination, Sangeet, corporate and private event planning in Sri Lanka by JADE Event Planners.",
  origin: process.env.SITE_URL || "http://localhost:3000",
  email: "letscelebrate@jadeeventplanners.com",
  phone: { label: "+94 70 345 0264", href: "tel:+94703450264" },
  /** International number without "+". Set only once JADE confirms WhatsApp. */
  whatsapp: null as string | null,
  /** Set once JADE confirms its base, for example "Colombo, Sri Lanka". */
  locality: null as string | null,
  social: [
    {
      label: "Instagram",
      href: "https://www.instagram.com/jade_eventplanners/",
    },
    { label: "Facebook", href: "https://www.facebook.com/jade_eventplanners/" },
    { label: "TikTok", href: "https://www.tiktok.com/@jade_eventplanners" },
  ],
  google: {
    href: "https://share.google/1rCRmDC7ff908tVlt",
    rating: "5.0",
    reviews: 43,
    checked: "23 December 2026",
  },
};

export const mainNav = [
  { label: "About", href: "/about" },
  { label: "Services", href: "/services" },
  { label: "Portfolio", href: "/portfolio" },
  { label: "Contact", href: "/contact" },
];

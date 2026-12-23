/**
 * Our own summaries of public Google reviews, read on 23 December 2026. They
 * are not quotations and must not be shown in quotation marks. Replace with
 * approved wording when JADE supplies it.
 */
export type TestimonialSummary = {
  reviewer: string;
  summary: string;
  theme: "Calm" | "Coordination" | "Ideas and care";
};

export const testimonials: TestimonialSummary[] = [
  {
    reviewer: "Denathi Pussegoda",
    summary:
      "JADE planned the Sangeet, looked after family, vendors, décor and the camera crew, and coped with a last-minute change of venue.",
    theme: "Coordination",
  },
  {
    reviewer: "Sarala Madhu",
    summary:
      "Planning felt far less stressful with a friendly team on hand, and a lighting problem was put right.",
    theme: "Calm",
  },
  {
    reviewer: "Kimodi Wijesuriya",
    summary:
      "Praise for the creativity and décor, and for calm, professional coordination all the way through the wedding.",
    theme: "Ideas and care",
  },
  {
    reviewer: "Supushpitha Atapattu",
    summary:
      "The team kept vendors in step and dealt with unexpected challenges behind the scenes.",
    theme: "Coordination",
  },
  {
    reviewer: "Pabasara Herath",
    summary:
      "The wedding day was well coordinated and individual requests were given proper attention.",
    theme: "Ideas and care",
  },
  {
    reviewer: "Thakshila Ranathunge",
    summary: "A well-organised wedding, free of stress.",
    theme: "Calm",
  },
  {
    reviewer: "Lakshi Gunawardena",
    summary:
      "Manindra and Sheema were praised for their ideas, professionalism and support.",
    theme: "Ideas and care",
  },
  {
    reviewer: "Shenal Pussegoda",
    summary:
      "The team took care of the details throughout a pre-wedding ceremony.",
    theme: "Calm",
  },
  {
    reviewer: "Sandali Kariyawasam",
    summary: "The wedding celebration was carried out seamlessly.",
    theme: "Coordination",
  },
  {
    reviewer: "Hirumi Gunatilake",
    summary:
      "A strong recommendation for the planning team, with thanks to Manindra and Sheema.",
    theme: "Ideas and care",
  },
];

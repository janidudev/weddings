export type FaqItem = { id: string; question: string; answer: string };
export type FaqGroup = { heading: string; items: FaqItem[] };

export const faqGroups: FaqGroup[] = [
  {
    heading: "Planning with JADE",
    items: [
      {
        id: "events",
        question: "What kinds of events does JADE plan?",
        answer:
          "Weddings, Sangeet and other pre-wedding celebrations, corporate functions and private gatherings.",
      },
      {
        id: "day-only",
        question: "Can JADE help with the wedding day only?",
        answer:
          "Yes. If your plans are already in place, ask about wedding day coordination and tell us which vendors you have booked.",
      },
      {
        id: "vendors",
        question: "Does JADE supply the décor and photography itself?",
        answer:
          "JADE coordinates décor, photography, videography and lighting teams. When you discuss your event, ask who will provide each part and how it will be arranged.",
      },
      {
        id: "changes",
        question: "What happens if plans change close to the event?",
        answer:
          "Let the team know straight away. Clients have described JADE handling last-minute changes, including a new venue. What is possible will depend on your event and its suppliers.",
      },
    ],
  },
  {
    heading: "Dates, places and cost",
    items: [
      {
        id: "when",
        question: "When should I get in touch?",
        answer:
          "As soon as you have a date or season in mind. An early start leaves more choice of venues and suppliers, but you are welcome to ask about a date that is close.",
      },
      {
        id: "where",
        question: "Where in Sri Lanka does JADE work?",
        answer:
          "Give us the venue or area in your enquiry. The team will confirm whether it can cover the location.",
      },
      {
        id: "cost",
        question: "How much does planning cost?",
        answer:
          "It depends on the event, guest numbers, location and how much support you need. Share those details, along with a budget if you have one, and ask for a quotation.",
      },
    ],
  },
  {
    heading: "Sending an enquiry",
    items: [
      {
        id: "booking",
        question: "Does an enquiry reserve my date?",
        answer:
          "No. An enquiry starts a conversation. Your date is only booked once JADE has confirmed it with you directly.",
      },
      {
        id: "undecided",
        question: "What if I have not decided on the details?",
        answer:
          "That is fine. We need your name, contact details and the type of event. Everything else can be left blank.",
      },
      {
        id: "privacy",
        question: "What happens to the information I send?",
        answer:
          "It is used to reply to your enquiry. The privacy notice explains what the form collects and how it is delivered.",
      },
    ],
  },
];

const previewIds = ["day-only", "vendors", "cost", "booking"];

export const faqPreview = faqGroups
  .flatMap((group) => group.items)
  .filter((item) => previewIds.includes(item.id));

import { images, type SiteImage } from "./images";

export type ServiceGroup = "Weddings" | "Celebrations" | "Corporate";

export type Service = {
  slug: string;
  name: string;
  group: ServiceGroup;
  /** One sentence for overviews. */
  summary: string;
  title: string;
  lead: string;
  metaTitle: string;
  metaDescription: string;
  /** Composition of the opening section. */
  opening: "wide" | "portrait" | "split";
  image: SiteImage;
  detail: SiteImage;
  story: { heading: string; body: string[] };
  scopeHeading: string;
  scope: { title: string; text: string }[];
  helpful: { heading: string; items: string[] };
  questions: { question: string; answer: string }[];
  related: string[];
  enquiry: { heading: string; text: string };
};

export const services: Service[] = [
  {
    slug: "wedding-planning",
    name: "Wedding planning",
    group: "Weddings",
    summary:
      "Support from the first ideas to the last guest leaving, with one team keeping every supplier and family request in view.",
    title: "Wedding planning, from first idea to last dance",
    lead: "Share the wedding you picture. JADE shapes the plan, brings the right people together and keeps the details moving.",
    metaTitle: "Wedding Planners in Sri Lanka",
    metaDescription:
      "Personal wedding planning in Sri Lanka from JADE Events: concept and design coordination, vendor management and support through to the wedding day.",
    opening: "wide",
    image: images.gardenReception,
    detail: images.goldNecklace,
    story: {
      heading: "A wedding that feels like the two of you",
      body: [
        "Every family brings its own customs, tastes and opinions. Planning starts by listening to them, then turning what matters most into a clear idea of how the day should look and feel.",
        "From there, the many conversations with décor, photography, lighting and venue teams run through one place. You make the decisions that matter to you, without having to chase the rest.",
      ],
    },
    scopeHeading: "Where JADE can help",
    scope: [
      {
        title: "Concept and design",
        text: "Ideas for the setting, colours, flowers and décor, brought together into one direction for every supplier to follow.",
      },
      {
        title: "Vendor coordination",
        text: "Working with the décor, photography, videography and lighting teams chosen for your wedding.",
      },
      {
        title: "Family communication",
        text: "Keeping both families informed, so the right people know what is happening and when.",
      },
      {
        title: "The day itself",
        text: "A team on hand to run the plan and deal with surprises while you stay with your guests.",
      },
    ],
    helpful: {
      heading: "Helpful to share when you enquire",
      items: [
        "Your date, or the month you have in mind",
        "The venue, or the area you prefer",
        "A rough guest count",
        "Customs or ceremonies you want to include",
      ],
    },
    questions: [
      {
        question: "Can we enquire before booking a venue?",
        answer:
          "Yes. Leave the venue blank or tell us the area you like. If you already have a shortlist, include it in your message.",
      },
      {
        question: "Can we bring vendors we have already chosen?",
        answer:
          "Tell us who is already booked when you enquire. JADE can then talk through how to coordinate with them and what is still needed.",
      },
      {
        question: "Can you plan the Sangeet as well?",
        answer:
          "Yes, JADE plans Sangeet and other pre-wedding events. Mention every function you have in mind so they can be considered together.",
      },
    ],
    related: ["wedding-day-coordination", "pre-wedding-celebrations"],
    enquiry: {
      heading: "Tell us about your wedding",
      text: "A date and a few thoughts are enough to begin.",
    },
  },
  {
    slug: "wedding-day-coordination",
    name: "Wedding day coordination",
    group: "Weddings",
    summary:
      "For couples whose plans are in place and who want someone else watching the clock on the day.",
    title: "Be present on your wedding day",
    lead: "You have made the plans. JADE can take them from there, guiding the vendors and the running order so you are free to enjoy it.",
    metaTitle: "Wedding Day Coordination in Sri Lanka",
    metaDescription:
      "Wedding day coordinators in Sri Lanka. JADE Events manages vendors, timing and last-minute changes so couples and families can enjoy the day.",
    opening: "portrait",
    image: images.shorelineChairs,
    detail: images.ceremonyGuests,
    story: {
      heading: "Someone else holds the running order",
      body: [
        "On the day, small questions arrive constantly. Where should the flowers go? Has the photographer eaten? Is the family ready for portraits? Coordination means those questions reach JADE first.",
        "Reviewers describe the team staying calm behind the scenes, resolving a lighting problem in one case and adapting to a late change of venue in another.",
      ],
    },
    scopeHeading: "What coordination covers",
    scope: [
      {
        title: "Timeline",
        text: "Following the order of the day and keeping each part ready for the next.",
      },
      {
        title: "Vendor contact",
        text: "Being the person suppliers turn to as they arrive, set up and work.",
      },
      {
        title: "Family and guests",
        text: "Letting family members know where they need to be, without the couple having to ask.",
      },
      {
        title: "Unexpected changes",
        text: "Finding a practical answer when something does not go to plan.",
      },
    ],
    helpful: {
      heading: "Useful details to have ready",
      items: [
        "Your venue and start time",
        "Vendors already booked, with contact names",
        "The order of ceremonies, even in draft",
        "Anything you are worried about",
      ],
    },
    questions: [
      {
        question: "How is this different from full wedding planning?",
        answer:
          "Planning covers the ideas, suppliers and decisions leading up to the wedding. Coordination concentrates on carrying out plans you have already made.",
      },
      {
        question: "When should we get in touch?",
        answer:
          "As soon as your date and main suppliers are settled. The more time JADE has to learn your plans, the smoother the handover.",
      },
      {
        question: "What if something changes at the last minute?",
        answer:
          "Tell the team as early as you can. Reviewers have mentioned JADE handling late changes, though what is possible always depends on the situation.",
      },
    ],
    related: ["wedding-planning", "pre-wedding-celebrations"],
    enquiry: {
      heading: "Hand over the running order",
      text: "Send us your date, venue and what you have arranged so far.",
    },
  },
  {
    slug: "pre-wedding-celebrations",
    name: "Sangeet and pre-wedding celebrations",
    group: "Weddings",
    summary:
      "Music, colour and family, planned with the same care as the wedding that follows.",
    title: "Sangeet nights and the days before",
    lead: "The gatherings before a wedding are often the ones families talk about for years. JADE helps you plan them without wearing everyone out.",
    metaTitle: "Sangeet and Pre-Wedding Event Planners in Sri Lanka",
    metaDescription:
      "Plan a Sangeet or pre-wedding celebration in Sri Lanka with JADE Events. Help with décor, vendors, camera crews and family coordination.",
    opening: "split",
    image: images.hennaCircle,
    detail: images.gardenDrapes,
    story: {
      heading: "Lively for guests, calm for hosts",
      body: [
        "A Sangeet has performances to order, relatives to gather and a room that needs to come alive at the right moment. It deserves its own plan, separate from the wedding day.",
        "In their reviews, clients mention JADE coordinating family members, vendors and the camera crew at a Sangeet, along with the décor.",
      ],
    },
    scopeHeading: "Planning the celebration",
    scope: [
      {
        title: "Look and atmosphere",
        text: "Colour, seating, flowers and lighting that suit the mood of the evening and the space you have.",
      },
      {
        title: "Order of the evening",
        text: "A running order for arrivals, performances, food and dancing.",
      },
      {
        title: "Family coordination",
        text: "Keeping performers and relatives on both sides up to date.",
      },
      {
        title: "Vendors and crew",
        text: "Coordinating décor, sound, lighting and camera teams.",
      },
    ],
    helpful: {
      heading: "Worth mentioning in your enquiry",
      items: [
        "Which functions you are planning, and on which days",
        "Whether it is at home or at a venue",
        "Performances, music or rituals to include",
        "The wedding date it leads up to",
      ],
    },
    questions: [
      {
        question: "Which pre-wedding events can JADE plan?",
        answer:
          "Clients have reviewed JADE's work on Sangeet and pre-wedding ceremonies. For any other function, describe it in your enquiry and the team will confirm how it can help.",
      },
      {
        question: "Can we book a Sangeet without wedding planning?",
        answer:
          "You can enquire about a single event. Choose the pre-wedding option in the form and tell us what you need.",
      },
    ],
    related: ["wedding-planning", "private-celebrations"],
    enquiry: {
      heading: "Plan the night before the big day",
      text: "Tell us which functions you are hosting and who will be there.",
    },
  },
  {
    slug: "corporate-events",
    name: "Corporate events",
    group: "Corporate",
    summary:
      "Company functions with clear logistics, a considered setting and one point of contact.",
    title: "Corporate events that run to time",
    lead: "Give your team and guests a well-organised occasion, with JADE looking after the planning, suppliers and logistics.",
    metaTitle: "Corporate Event Planners in Sri Lanka",
    metaDescription:
      "Corporate event planning and coordination in Sri Lanka. JADE Events manages logistics, vendors and event-day running for company functions.",
    opening: "wide",
    image: images.ballroom,
    detail: images.menuCard,
    story: {
      heading: "Clear plans for busy teams",
      body: [
        "Company events usually land on someone who already has a full-time job. JADE takes on the planning and supplier coordination, so your colleagues can concentrate on the guests and the message.",
        "Begin with the purpose of the event and who it is for. The setting, schedule and practical arrangements follow from there.",
      ],
    },
    scopeHeading: "Support for your event",
    scope: [
      {
        title: "Planning",
        text: "Turning your brief into a workable plan with an agreed schedule.",
      },
      {
        title: "Logistics",
        text: "Coordinating the venue, set-up and movement of people and equipment.",
      },
      {
        title: "Suppliers",
        text: "Managing the décor, lighting, photography and other teams involved.",
      },
      {
        title: "Event-day running",
        text: "Overseeing the schedule on site and responding when plans change.",
      },
    ],
    helpful: {
      heading: "What to include in your brief",
      items: [
        "The purpose of the event",
        "Expected attendance",
        "Your preferred date and location",
        "Budget range and approval timeline",
      ],
    },
    questions: [
      {
        question: "What size of event can JADE manage?",
        answer:
          "Include your expected attendance and venue in the enquiry. The team will confirm whether the event is a good fit.",
      },
      {
        question: "Can you provide a quotation for internal approval?",
        answer:
          "Ask for one in your enquiry and mention your deadline. A quotation depends on the scope, guest numbers and venue.",
      },
    ],
    related: ["private-celebrations"],
    enquiry: {
      heading: "Send us your brief",
      text: "Tell us the purpose, the date and how many people you expect.",
    },
  },
  {
    slug: "private-celebrations",
    name: "Private celebrations",
    group: "Celebrations",
    summary:
      "Birthdays, milestones and intimate dinners, planned around the people you are gathering.",
    title: "Private celebrations, close to home",
    lead: "Milestones, family parties and small dinners deserve thought too. JADE plans them so the host can sit down with everyone else.",
    metaTitle: "Private Party and Celebration Planners in Sri Lanka",
    metaDescription:
      "Private event planning in Sri Lanka for milestones, family parties and intimate gatherings. Talk to JADE Events about your celebration.",
    opening: "portrait",
    image: images.stringLightTable,
    detail: images.candleTable,
    story: {
      heading: "Small gatherings, properly looked after",
      body: [
        "The best parties feel effortless to the people attending. Behind that ease is a list of small decisions about light, seating, food and timing.",
        "Tell JADE who you are celebrating and what they love. The team can help shape the idea, coordinate the suppliers and keep the evening moving.",
      ],
    },
    scopeHeading: "How JADE can support a host",
    scope: [
      {
        title: "A personal idea",
        text: "A theme or setting drawn from the person or milestone being celebrated.",
      },
      {
        title: "Setting and décor",
        text: "Coordinating flowers, tables, lighting and décor to suit your home or venue.",
      },
      {
        title: "Suppliers",
        text: "Handling the calls and timings with the teams involved.",
      },
      {
        title: "Hosting support",
        text: "Looking after the running of the event, so you can spend it with your guests.",
      },
    ],
    helpful: {
      heading: "Tell us a little about",
      items: [
        "Who or what you are celebrating",
        "How many people you would like to invite",
        "Whether you are hosting at home or elsewhere",
        "Any surprises we should keep quiet about",
      ],
    },
    questions: [
      {
        question: "Is there a minimum number of guests?",
        answer:
          "JADE lists intimate gatherings among its events. Share your approximate numbers and the team will confirm what it can offer.",
      },
      {
        question: "Can the event be held at home?",
        answer:
          "Mention it in your enquiry with a short description of the space. The team can then discuss what is practical.",
      },
    ],
    related: ["pre-wedding-celebrations", "corporate-events"],
    enquiry: {
      heading: "Who are we celebrating?",
      text: "Share the occasion, the date and the people coming.",
    },
  },
];

export const getService = (slug: string) =>
  services.find((service) => service.slug === slug);

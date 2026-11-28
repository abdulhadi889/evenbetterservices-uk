export type BlogPost = {
  slug: string;
  title: string;
  excerpt: string;
  date: string;
  readingMinutes: number;
  tags: string[];
  body: string[];
};

export const posts: BlogPost[] = [
  {
    slug: "what-to-ask-before-you-choose-support",
    title: "What to ask before you choose a support partner",
    excerpt:
      "A short checklist for families, care providers and owners who want practical help rather than a vague promise.",
    date: "2026-10-14",
    readingMinutes: 5,
    tags: ["Getting started", "Advice"],
    body: [
      "The useful question is not “what else do you sell?”. It is “what will be true when this piece of work is finished?”. A training course, a holiday, a staffing search and a compliance review are different outcomes. They should not be sold as the same package.",
      "Ask who will do the work, how often you will hear from them, and what sits outside the fee. A clear boundary is a good sign. So is a written quote before anyone asks you to pay.",
      "Ask how they handle regulated work. Care and training carry duties that a general business brochure can gloss over. You want someone who will say what they will not advise, as well as what they will.",
      "Then ask what happens if the brief changes. Good support can flex. It should not quietly turn into open-ended cost. Even Better Services confirms scope, timing and fee in writing so the next step is obvious.",
    ],
  },
  {
    slug: "planning-a-family-trip-without-the-rush",
    title: "Planning a family trip without the last-minute rush",
    excerpt:
      "Halal-friendly travel is easier when safety, comfort and trusted guides are decided before the dates are locked.",
    date: "2026-09-22",
    readingMinutes: 4,
    tags: ["Holidays", "Families"],
    body: [
      "Family travel fails in the small print: rooms that do not work for the group, transfers that assume a car you do not have, and a guide nobody has actually spoken to.",
      "Start with who is travelling and what the trip is for. Hajj and Umrah, a UK break, and a visit to Pakistan or Azad Kashmir are not interchangeable plans. The right pace, food and lodging follow from that purpose.",
      "Confirm the practical pieces early: accessibility, prayer facilities, who meets you on arrival, and what the quoted price includes. A lower headline number is not a saving if transfers and guidance are extra.",
      "Even Better Holidays plans with safety and comfort first, then books against a quote you have already seen. If you are comparing options, bring the dates and the group size — that is enough to start.",
    ],
  },
  {
    slug: "care-providers-and-the-quiet-compliance-work",
    title: "The quiet compliance work that keeps a care service steady",
    excerpt:
      "Registration and day-to-day practice are easier to maintain when someone treats them as operating work, not a one-off panic.",
    date: "2026-08-05",
    readingMinutes: 6,
    tags: ["Care", "Compliance"],
    body: [
      "Care providers rarely struggle because they do not care about standards. They struggle because registration updates, records and daily practice compete with the actual care.",
      "A useful adviser separates three jobs: what the regulator expects, what the team can realistically run this month, and which documents are missing. Mixing those three into one dramatic overhaul usually creates a folder nobody opens.",
      "Person-centred care still needs ordinary systems. Who updates the record? Who checks training is current? Who notices when a process has drifted? Those questions are more valuable than a new policy template on its own.",
      "Even Better Care Homes works with new and existing operators on registration, compliance updates and practical standards. If you are already running a service, say what feels fragile. That is a better brief than a request for “everything”.",
    ],
  },
];

export function getPost(slug: string) {
  return posts.find((p) => p.slug === slug);
}

export function postSlugs() {
  return posts.map((p) => p.slug);
}

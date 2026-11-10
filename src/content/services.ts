export type Service = {
  slug: string;
  name: string;
  emoji: string;
  description: string;
};

export const services: Service[] = [
  {
    slug: "training",
    name: "Even Better Training",
    emoji: "📚",
    description:
      "We deliver CPD-accredited, practical training courses for individuals, carers and businesses across Greater Manchester and the UK. Our sessions include care compliance, business skills and trauma-informed practice, designed to help teams meet regulatory standards, build confidence and increase employability skills.",
  },
  {
    slug: "business-development",
    name: "Even Better Business Development",
    emoji: "📈",
    description:
      "We support growing UK businesses with strategy, planning and scaling guidance — from start-up setup to expanding into new markets. We help streamline operations, improve compliance and create clear growth roadmaps for long-term success.",
  },
  {
    slug: "holidays",
    name: "Even Better Holidays",
    emoji: "✈",
    description:
      "Specialist halal-friendly, family-focused holiday planning including trips for Hajj & Umrah, breaks across the UK and travel to Pakistan & Azad Kashmir. We prioritise safety, comfort and trusted local guides for every journey.",
  },
  {
    slug: "care-homes",
    name: "Even Better Care Homes",
    emoji: "🏠",
    description:
      "OFSTED-aligned supported accommodation and care home advisory services, helping providers with registration, compliance updates and day-to-day best practice. We work with existing and new care operators to deliver safe, person-centred care for residents.",
  },
  {
    slug: "business-products",
    name: "Even Better Business Products",
    emoji: "📦",
    description:
      "Curated practical supplies and resources tailored for small-to-medium UK businesses — from compliance documentation packs to office and operational essentials, sourced for value and reliability.",
  },
  {
    slug: "business-services",
    name: "Even Better Business Services",
    emoji: "🤝",
    description:
      "Back-office and administrative support for growing companies: record-keeping, compliance checks, CPD management and general business admin to free up time for core work.",
  },
  {
    slug: "agency",
    name: "Even Better Agency",
    emoji: "👥",
    description:
      "Our agency connects skilled people with businesses needing reliable staff, plus support for recruitment processes, vetting and temporary-to-permanent placements across care, training and commercial sectors.",
  },
  {
    slug: "products",
    name: "Even Better Products",
    emoji: "🛒",
    description:
      "A range of consumer-focused everyday essentials and family-friendly goods, selected for quality and fair pricing for households and individual customers.",
  },
  {
    slug: "utilities",
    name: "Even Better Utilities",
    emoji: "⚡",
    description:
      "We help homes and small businesses compare and secure better-value energy, broadband and utility packages, with simple guidance to switch and save on monthly costs.",
  },
];

export const serviceInterestOptions = [
  ...services.map((s) => s.name),
  "General Enquiry",
] as const;

export function getService(slug: string) {
  return services.find((s) => s.slug === slug);
}

export function serviceSlugs() {
  return services.map((s) => s.slug);
}

export type Service = {
  slug: string;
  name: string;
  short: string;
  summary: string;
  outcomes: string[];
  idealFor: string;
  accent: string;
  /** When set, cards/CTAs open this URL (new tab) instead of an in-app route. */
  externalHref?: string;
};

export const TRAINING_SITE_URL = "https://evenbettertraining.co.uk/" as const;

export function getServiceHref(service: Pick<Service, "slug" | "externalHref">) {
  return service.externalHref ?? `/services/${service.slug}`;
}

export function isExternalService(service: Pick<Service, "externalHref">) {
  return Boolean(service.externalHref);
}

/** Nine services — names + full descriptions from the official brand package PDF. */
export const services: Service[] = [
  {
    slug: "training",
    name: "Even Better Training",
    short: "CPD-accredited practical training for carers, individuals and businesses.",
    summary:
      "We deliver CPD-accredited, practical training courses for individuals, carers and businesses across Greater Manchester and the UK. Our sessions include care compliance, business skills and trauma-informed practice, designed to help teams meet regulatory standards, build confidence and increase employability skills.",
    outcomes: [
      "Care compliance and regulatory standards",
      "Business skills and employability",
      "Trauma-informed practice sessions",
    ],
    idealFor: "Individuals, carers and UK businesses",
    accent: "#2ec4b6",
    externalHref: TRAINING_SITE_URL,
  },
  {
    slug: "business-development",
    name: "Even Better Business Development",
    short: "Strategy, planning and scaling guidance for growing UK businesses.",
    summary:
      "We support growing UK businesses with strategy, planning and scaling guidance — from start-up setup to expanding into new markets. We help streamline operations, improve compliance and create clear growth roadmaps for long-term success.",
    outcomes: [
      "Start-up setup through market expansion",
      "Operations and compliance streamlining",
      "Clear long-term growth roadmaps",
    ],
    idealFor: "Start-ups and growing UK companies",
    accent: "#38bdf8",
  },
  {
    slug: "holidays",
    name: "Even Better Holidays",
    short: "Halal-friendly, family-focused holiday planning with trusted guides.",
    summary:
      "Specialist halal-friendly, family-focused holiday planning including trips for Hajj & Umrah, breaks across the UK and travel to Pakistan & Azad Kashmir. We prioritise safety, comfort and trusted local guides for every journey.",
    outcomes: [
      "Hajj & Umrah travel planning",
      "UK breaks and Pakistan & Azad Kashmir trips",
      "Safety, comfort and trusted local guides",
    ],
    idealFor: "Families seeking halal-friendly travel",
    accent: "#5eead4",
  },
  {
    slug: "care-homes",
    name: "Even Better Care Homes",
    short: "OFSTED-aligned care and supported accommodation advisory.",
    summary:
      "OFSTED-aligned supported accommodation and care home advisory services, helping providers with registration, compliance updates and day-to-day best practice. We work with existing and new care operators to deliver safe, person-centred care for residents.",
    outcomes: [
      "Registration and compliance support",
      "Day-to-day best practice guidance",
      "Safe, person-centred care standards",
    ],
    idealFor: "Existing and new care operators",
    accent: "#22d3ee",
  },
  {
    slug: "business-products",
    name: "Even Better Business Products",
    short: "Practical supplies and resources for small-to-medium UK businesses.",
    summary:
      "Curated practical supplies and resources tailored for small-to-medium UK businesses — from compliance documentation packs to office and operational essentials, sourced for value and reliability.",
    outcomes: [
      "Compliance documentation packs",
      "Office and operational essentials",
      "Sourced for value and reliability",
    ],
    idealFor: "SME operators and office teams",
    accent: "#67e8f9",
  },
  {
    slug: "business-services",
    name: "Even Better Business Services",
    short: "Back-office admin, compliance checks and CPD management.",
    summary:
      "Back-office and administrative support for growing companies: record-keeping, compliance checks, CPD management and general business admin to free up time for core work.",
    outcomes: [
      "Record-keeping and admin support",
      "Compliance checks and CPD management",
      "Time freed for core business work",
    ],
    idealFor: "Growing companies needing back-office help",
    accent: "#2dd4bf",
  },
  {
    slug: "agency",
    name: "Even Better Agency",
    short: "Reliable staffing, vetting and temporary-to-permanent placements.",
    summary:
      "Our agency connects skilled people with businesses needing reliable staff, plus support for recruitment processes, vetting and temporary-to-permanent placements across care, training and commercial sectors.",
    outcomes: [
      "Skilled candidate matching",
      "Recruitment and vetting support",
      "Temp-to-permanent placements",
    ],
    idealFor: "Care, training and commercial employers",
    accent: "#60a5fa",
  },
  {
    slug: "products",
    name: "Even Better Products",
    short: "Everyday essentials and family-friendly goods at fair prices.",
    summary:
      "A range of consumer-focused everyday essentials and family-friendly goods, selected for quality and fair pricing for households and individual customers.",
    outcomes: [
      "Everyday household essentials",
      "Family-friendly product selection",
      "Quality with fair pricing",
    ],
    idealFor: "Households and individual customers",
    accent: "#34d399",
  },
  {
    slug: "utilities",
    name: "Even Better Utilities",
    short: "Better-value energy, broadband and utility switching guidance.",
    summary:
      "We help homes and small businesses compare and secure better-value energy, broadband and utility packages, with simple guidance to switch and save on monthly costs.",
    outcomes: [
      "Energy and broadband comparisons",
      "Simple switch-and-save guidance",
      "Lower monthly utility costs",
    ],
    idealFor: "Homes and small businesses",
    accent: "#7dd3fc",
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

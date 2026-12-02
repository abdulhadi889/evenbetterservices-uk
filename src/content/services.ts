export type ServiceCategory = "software" | "business";

export type Service = {
  slug: string;
  name: string;
  short: string;
  summary: string;
  outcomes: string[];
  idealFor: string;
  accent: string;
  category: ServiceCategory;
  /** When set, cards/CTAs open this URL (new tab) instead of an in-app route. */
  externalHref?: string;
  /** Button label when externalHref is set. */
  externalLabel?: string;
  /** Optional availability / booking notice shown on cards and detail pages. */
  notice?: string;
  /** Short status chip on cards (e.g. Available soon). */
  statusLabel?: string;
};

export const TRAINING_SITE_URL = "https://evenbettertraining.co.uk/" as const;

export function getServiceHref(service: Pick<Service, "slug" | "externalHref">) {
  return service.externalHref ?? `/services/${service.slug}`;
}

export function isExternalService(service: Pick<Service, "externalHref">) {
  return Boolean(service.externalHref);
}

/** Name without the "Even Better" prefix, for menus and tiles. */
export function serviceShortName(service: Pick<Service, "name"> & { slug?: string }) {
  if (service.slug === "ai-solutions" || service.name === "EBST") return "EBST";
  if (service.slug === "products" || service.name === "EBP") return "EBP";
  return service.name.replace(/^Even Better\s+/i, "");
}

/** The four live businesses. */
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
    accent: "#f59e0b",
    category: "business",
    externalHref: TRAINING_SITE_URL,
    externalLabel: "Visit Even Better Training",
  },
  {
    slug: "business",
    name: "Even Better Business",
    short: "Strategy, operations and back-office support for growing UK companies.",
    summary:
      "We support growing UK businesses with strategy, planning and day-to-day operational help — from start-up setup to expanding into new markets. We help streamline operations, improve compliance and create clear growth roadmaps so teams can scale with confidence.",
    outcomes: [
      "Growth strategy and market expansion",
      "Operations and compliance streamlining",
      "Back-office admin and CPD support",
    ],
    idealFor: "Start-ups and growing UK companies",
    accent: "#38bdf8",
    category: "business",
  },
  {
    slug: "products",
    name: "EBP",
    short: "Even Better Products — everyday essentials and family-friendly goods at fair prices.",
    summary:
      "EBP (Even Better Products) offers consumer-focused everyday essentials and family-friendly goods, selected for quality and fair pricing for households and individual customers.",
    outcomes: [
      "Everyday household essentials",
      "Family-friendly product selection",
      "Quality with fair pricing",
    ],
    idealFor: "Households and individual customers",
    accent: "#f472b6",
    category: "business",
  },
  {
    slug: "ai-solutions",
    name: "EBST",
    short: "Even Better Software & Technology — AI, apps and digital products for real UK teams.",
    summary:
      "EBST (Even Better Software & Technology) designs and builds practical AI solutions and digital products for UK businesses — from assistants and automation to web, mobile and cloud software. Every project starts with a clear use case so teams can adopt technology with confidence.",
    outcomes: [
      "AI assistants and workflow automation",
      "Web, mobile and custom software",
      "Safe rollout for real business teams",
    ],
    idealFor: "Businesses ready to automate and productise with AI",
    accent: "#ff7a3d",
    category: "software",
  },
];

export const softwareServices = services.filter((s) => s.category === "software");
export const businessServices = services.filter((s) => s.category === "business");
export const coreServices = services;

/** Featured homepage pillars. */
export type BrandPillar = {
  id: string;
  name: string;
  shortName?: string;
  tagline: string;
  copy: string;
  accent: string;
  glow: string;
  iconSlug: string;
  href: string;
  external?: boolean;
  cta: string;
  points: string[];
  size: "small" | "large";
};

export const brandPillars: BrandPillar[] = [
  {
    id: "training",
    name: "Even Better Training",
    tagline: "Learn with confidence",
    copy: "CPD-accredited courses for carers, individuals and teams.",
    accent: "#f59e0b",
    glow: "rgba(245, 158, 11, 0.45)",
    iconSlug: "training",
    href: TRAINING_SITE_URL,
    external: true,
    cta: "Explore training",
    points: ["CPD-accredited", "Care & compliance"],
    size: "small",
  },
  {
    id: "business",
    name: "Even Better Business",
    tagline: "Grow with clarity",
    copy: "Strategy, operations and back-office support for UK companies.",
    accent: "#38bdf8",
    glow: "rgba(56, 189, 248, 0.42)",
    iconSlug: "business",
    href: "/services/business",
    cta: "Explore business",
    points: ["Growth roadmaps", "Ops support"],
    size: "small",
  },
  {
    id: "ebst",
    name: "EBST",
    shortName: "Even Better Software & Technology",
    tagline: "Build smarter",
    copy: "AI, software and digital products your team will actually use.",
    accent: "#ff7a3d",
    glow: "rgba(255, 122, 61, 0.42)",
    iconSlug: "ai-solutions",
    href: "/services/ai-solutions",
    cta: "Explore EBST",
    points: ["AI assistants", "Custom software"],
    size: "small",
  },
  {
    id: "ebp",
    name: "EBP",
    shortName: "Even Better Products",
    tagline: "Everyday, made better",
    copy: "Curated household essentials and family-friendly goods — quality picks at fair prices for homes across the UK.",
    accent: "#f472b6",
    glow: "rgba(244, 114, 182, 0.42)",
    iconSlug: "products",
    href: "/services/products",
    cta: "Explore EBP",
    points: ["Household essentials", "Family-friendly", "Fair pricing"],
    size: "large",
  },
];

export const smallBrandPillars = brandPillars.filter((p) => p.size === "small");
export const largeBrandPillars = brandPillars.filter((p) => p.size === "large");

export const serviceInterestOptions = [...services.map((s) => s.name), "General Enquiry"] as const;

export function getService(slug: string) {
  return services.find((s) => s.slug === slug);
}

export function serviceSlugs() {
  return services.map((s) => s.slug);
}

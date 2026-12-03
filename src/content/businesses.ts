import { TRAINING_SITE_URL } from "@/content/services";
import { STUDIO_URL } from "@/content/studio";

export type Business = {
  code: string;
  name: string;
  tagline: string;
  description: string;
  highlights: string[];
  accent: string;
  /** Icon from `ServiceIcon`. */
  icon: string;
  href: string;
  ctaLabel: string;
  external?: boolean;
  secondary?: { href: string; label: string; external?: boolean };
};

/** The four businesses shown on EBS: three small boxes, then EBP in a large box. */
export const smallBusinesses: Business[] = [
  {
    code: "EBT",
    name: "Even Better Training",
    tagline: "CPD-accredited practical training",
    description: "Care compliance, business skills and trauma-informed courses for individuals, carers and teams.",
    highlights: ["CPD-accredited", "Care compliance", "Employability"],
    accent: "#f59e0b",
    icon: "training",
    href: TRAINING_SITE_URL,
    ctaLabel: "Visit training site",
    external: true,
  },
  {
    code: "EBB",
    name: "Even Better Business",
    tagline: "Growth, admin and compliance support",
    description: "Strategy, planning and back-office support that helps UK businesses start, grow and stay compliant.",
    highlights: ["Growth strategy", "Back-office admin", "Compliance"],
    accent: "#38bdf8",
    icon: "business-development",
    href: "/services/business-development",
    ctaLabel: "Explore business support",
    secondary: { href: "/services/business-services", label: "Business services" },
  },
  {
    code: "EBST",
    name: "Even Better Studio",
    tagline: "Software, AI and digital products",
    description: "AI agents, chatbots, automation, web and mobile apps built for real teams and real customers.",
    highlights: ["AI & automation", "Web & mobile apps", "SaaS"],
    accent: "#a855f7",
    icon: "software-development",
    href: "/ai-services",
    ctaLabel: "Explore the studio",
    secondary: { href: STUDIO_URL, label: "Studio site", external: true },
  },
];

export const SHOPIFY_STORE_URL = "https://0x63sa-61.myshopify.com/" as const;

export const featuredBusiness: Business = {
  code: "EBP",
  name: "Even Better Products",
  tagline: "Everyday essentials at fair prices",
  description:
    "Quality household essentials and family-friendly goods from trusted, reputable suppliers — selected for value, reliability and fair pricing.",
  highlights: ["Household essentials", "Family-friendly goods", "Trusted suppliers", "Fair prices"],
  accent: "#f472b6",
  icon: "products",
  href: SHOPIFY_STORE_URL,
  ctaLabel: "Shop now",
  external: true,
  secondary: { href: `${SHOPIFY_STORE_URL}collections/all`, label: "Browse catalogue", external: true },
};

export const businesses: Business[] = [...smallBusinesses, featuredBusiness];

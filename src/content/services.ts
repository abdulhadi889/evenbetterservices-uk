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

/** Even Better Products Shopify storefront. */
export const PRODUCTS_STORE_URL = "https://0x63sa-61.myshopify.com/" as const;

/** Independent UW Partner signup link — not an Even Better Services product. */
export const UW_PARTNER_SIGNUP_URL = "https://uw.partners/saj.ali/join" as const;

export const utilitiesRecommendation = {
  provider: "UW",
  partnerName: "Sajjad Ali",
  signupUrl: UW_PARTNER_SIGNUP_URL,
  packages: [
    {
      name: "Energy",
      detail: "Gas and electricity through UW, including competitive variable energy tariffs when combined with other UW services.",
    },
    {
      name: "Broadband",
      detail: "Home broadband packages from one award-winning utilities provider.",
    },
    {
      name: "Mobile",
      detail: "Mobile phone packages that can sit alongside your other UW services.",
    },
    {
      name: "Home phone",
      detail: "Landline and home phone options available as part of UW’s wider utilities range.",
    },
    {
      name: "Insurance",
      detail: "Additional UW insurance options for customers who want more of their household cover in one place.",
    },
  ],
  highlights: [
    "One provider for energy, broadband, mobile and more",
    "No-obligation quotes before you switch",
    "Up to £400 towards early exit fees when you switch 3 services (subject to UW’s current terms)",
    "Cashback card options that can reduce your monthly UW bill (subject to UW’s current terms)",
  ],
  steps: [
    {
      title: "Review your bills",
      copy: "Share your current services for a no-obligation look at where you may be overpaying, or start a quote yourself.",
    },
    {
      title: "See a clear quote",
      copy: "You’ll get a free quote showing possible savings. Only continue if you are happy with what UW offers.",
    },
    {
      title: "UW handles the switch",
      copy: "If you sign up, UW manages the switch. Your contract and supply are with UW, not Even Better Services.",
    },
  ],
  disclaimer:
    "Even Better Services does not sell, rebrand or supply UW packages. We recommend UW as an independent option through a UW Partner referral link. Any quote, contract, pricing, eligibility, savings claim or exit-fee support is provided by UW and subject to their terms. Please check current details on the UW Partner page before you switch.",
  partnerOpportunity:
    "UW also lets people become independent distributors / Partners so they can market gas, electric, home phone, broadband and mobile packages themselves. Even Better Services does not run that Partner scheme. If you want to explore becoming a UW Partner, email us and we will put you in touch.",
} as const;

export function getServiceHref(service: Pick<Service, "slug" | "externalHref">) {
  return service.externalHref ?? `/services/${service.slug}`;
}

export function isExternalService(service: Pick<Service, "externalHref">) {
  return Boolean(service.externalHref);
}

/** Name without the "Even Better" prefix, for menus and tiles. */
export function serviceShortName(service: Pick<Service, "name">) {
  const short = service.name.replace(/^Even Better\s+/i, "");
  return short === "AI" ? "AI Solutions" : short;
}

/** Core brand services plus software, AI and product engineering. */
export const services: Service[] = [
  {
    slug: "ai-solutions",
    name: "Even Better AI",
    short: "Practical AI assistants, automation and intelligent product features.",
    summary:
      "We design and build practical AI solutions for UK businesses — from customer-facing assistants and internal copilots to workflow automation that reduces manual work. Every project starts with a clear use case, clean data pathways and safeguards so teams can adopt AI with confidence.",
    outcomes: [
      "AI assistants and workflow automation",
      "Product features powered by language models",
      "Safe rollout plans for real business teams",
    ],
    idealFor: "Businesses ready to automate and productise with AI",
    accent: "#ff7a3d",
    category: "software",
  },
  {
    slug: "machine-learning",
    name: "Even Better Machine Learning",
    short: "Predictive models, forecasting and data-driven decision systems.",
    summary:
      "Our machine learning team builds models that forecast demand, score risk, personalise experiences and surface insights from your data. We cover data preparation, model training, evaluation and deployment into production systems your team can rely on.",
    outcomes: [
      "Forecasting and predictive scoring",
      "Model training, testing and monitoring",
      "Production-ready ML pipelines",
    ],
    idealFor: "Teams with data who need reliable predictions",
    accent: "#a855f7",
    category: "software",
  },
  {
    slug: "computer-vision",
    name: "Even Better Computer Vision",
    short: "Image and video systems for detection, inspection and recognition.",
    summary:
      "We build computer vision systems that detect objects, read documents, inspect quality and understand visual scenes. From proof-of-concept to edge or cloud deployment, we help you turn cameras and image data into operational advantage.",
    outcomes: [
      "Object detection and visual inspection",
      "Document and image recognition",
      "Edge and cloud vision deployment",
    ],
    idealFor: "Operations, retail, care and industrial teams",
    accent: "#ec4899",
    category: "software",
  },
  {
    slug: "embedded-systems",
    name: "Even Better Embedded Systems",
    short: "Firmware, IoT devices and hardware-connected software.",
    summary:
      "We develop embedded software and IoT solutions that connect devices, sensors and controllers to reliable applications. Our work covers firmware, device connectivity, secure updates and dashboards so hardware products feel finished and dependable.",
    outcomes: [
      "Firmware and device software",
      "IoT connectivity and secure updates",
      "Hardware-to-cloud product experiences",
    ],
    idealFor: "Product and engineering teams building connected devices",
    accent: "#19e3c4",
    category: "software",
  },
  {
    slug: "software-development",
    name: "Even Better Software Development",
    short: "Custom platforms, APIs and reliable backend systems.",
    summary:
      "We build custom software for growing organisations — internal platforms, customer portals, APIs and integrations that replace spreadsheets and fragmented tools. Delivery focuses on clarity, maintainability and systems that staff actually want to use.",
    outcomes: [
      "Custom platforms and portals",
      "APIs and system integrations",
      "Maintainable, production-ready codebases",
    ],
    idealFor: "Organisations needing tailored software, not off-the-shelf limits",
    accent: "#3b82f6",
    category: "software",
  },
  {
    slug: "web-apps",
    name: "Even Better Web & Apps",
    short: "Modern websites, web apps and responsive product interfaces.",
    summary:
      "From marketing sites to authenticated web applications, we design and develop fast, accessible digital experiences. We focus on clear journeys, strong performance and interfaces that look premium on desktop and mobile.",
    outcomes: [
      "Marketing sites and product web apps",
      "Responsive, accessible interfaces",
      "Fast load times and clean UX",
    ],
    idealFor: "Brands and product teams shipping online experiences",
    accent: "#22d3ee",
    category: "software",
  },
  {
    slug: "mobile-apps",
    name: "Even Better Mobile Apps",
    short: "Native-feel iOS and Android apps for customers and teams.",
    summary:
      "We create mobile apps that help customers book, buy, learn or manage services on the go. Whether you need a customer app or an internal field tool, we deliver polished interfaces with reliable offline-aware behaviour where it matters.",
    outcomes: [
      "Customer and staff mobile apps",
      "iOS and Android delivery",
      "Push notifications and device-ready UX",
    ],
    idealFor: "Businesses serving users on phones and tablets",
    accent: "#22c55e",
    category: "software",
  },
  {
    slug: "cloud-devops",
    name: "Even Better Cloud & DevOps",
    short: "Hosting, CI/CD, monitoring and secure cloud foundations.",
    summary:
      "We set up cloud infrastructure, continuous delivery pipelines and monitoring so your software ships safely and stays available. From first deployment to hardening and cost control, we keep environments stable as your product grows.",
    outcomes: [
      "Cloud hosting and environments",
      "CI/CD pipelines and releases",
      "Monitoring, security and cost control",
    ],
    idealFor: "Teams launching or scaling digital products",
    accent: "#818cf8",
    category: "software",
  },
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
    category: "business",
  },
  {
    slug: "holidays",
    name: "Even Better Holidays",
    short: "Family-friendly, family-focused holiday planning with trusted guides.",
    summary:
      "Family-friendly, family-focused holiday planning for breaks across the UK and carefully chosen international trips. We prioritise safety, comfort and trusted local guides for every journey. Dedicated faith-based travel will sit on a separate website when that venture is ready.",
    outcomes: [
      "UK family breaks and getaways",
      "Family-focused international trip planning",
      "Safety, comfort and trusted local guides",
    ],
    idealFor: "Families looking for friendly, well-planned travel",
    accent: "#fb7185",
    category: "business",
  },
  {
    slug: "care-homes",
    name: "Even Better Care Homes",
    short: "OFSTED-aligned care and supported accommodation advisory.",
    summary:
      "OFSTED-aligned supported accommodation and care home advisory services, helping providers with registration, compliance updates and day-to-day best practice. We work with existing and new care operators to deliver safe, person-centred care for residents. We are still taking enquiries — capacity is fully booked until February 2027, and new work will be scheduled from then.",
    outcomes: [
      "Registration and compliance support",
      "Day-to-day best practice guidance",
      "Safe, person-centred care standards",
    ],
    idealFor: "Existing and new care operators",
    accent: "#34d399",
    category: "business",
    notice:
      "Still taking enquiries — fully booked until February 2027. Enquire now to join the waiting list.",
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
    accent: "#eab308",
    category: "business",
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
    accent: "#c084fc",
    category: "business",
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
    category: "business",
    statusLabel: "Available soon",
  },
  {
    slug: "products",
    name: "Even Better Products",
    short: "Everyday essentials and family-friendly goods at fair prices.",
    summary:
      "A range of consumer-focused everyday essentials and family-friendly goods, selected for quality and fair pricing for households and individual customers. Shop the full range on our Even Better Products store.",
    outcomes: [
      "Everyday household essentials",
      "Family-friendly product selection",
      "Quality with fair pricing",
    ],
    idealFor: "Households and individual customers",
    accent: "#f472b6",
    category: "business",
    externalHref: PRODUCTS_STORE_URL,
    externalLabel: "Shop Even Better Products",
  },
  {
    slug: "utilities",
    name: "Even Better Utilities",
    short: "A recommended UW Partner route for energy, broadband, mobile and home phone.",
    summary:
      "We recommend UW (Utility Warehouse) as an independent utilities option for homes and small businesses looking at gas, electricity, broadband, mobile, home phone and related packages. This is not an Even Better Services product — UW remains the provider. You can request a no-obligation quote through our UW Partner referral link, and anyone interested in becoming a UW Partner themselves can contact us by email.",
    outcomes: [
      "Energy, broadband, mobile and home phone options",
      "No-obligation UW Partner quotes",
      "Clear recommendation — UW is the provider",
    ],
    idealFor: "Homes and small businesses reviewing utility bills",
    accent: "#84cc16",
    category: "business",
    externalHref: UW_PARTNER_SIGNUP_URL,
    externalLabel: "Get a no-obligation UW quote",
  },
];

export const softwareServices = services.filter((s) => s.category === "software");
export const businessServices = services.filter((s) => s.category === "business");

/** Everyday brand services shown on Services / Home (product ranges live elsewhere). */
const productRangeSlugs = new Set(["products", "business-products"]);
export const coreServices = businessServices.filter((s) => !productRangeSlugs.has(s.slug));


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

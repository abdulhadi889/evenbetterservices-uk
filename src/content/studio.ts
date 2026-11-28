/** Sister digital studio — software and digital product pages. */
export const STUDIO_URL = "https://evenbetterservices-studio.vercel.app" as const;

export type StudioDigitalProduct = {
  id: string;
  name: string;
  kind: string;
  blurb: string;
  summary: string;
  idealFor: string;
  outcomes: string[];
  accent: string;
  href: string;
  /** Local original image used on product cards. */
  image: string;
};

/** Digital products and software services from the studio site. */
export const studioDigitalProducts: StudioDigitalProduct[] = [
  {
    id: "ai-voice-agents",
    name: "AI Voice Agents",
    kind: "AI & automation",
    blurb: "Voice assistants for enquiries, appointment scheduling, call routing and business follow-ups.",
    summary:
      "Natural-sounding voice agents that answer calls, capture intent and hand off cleanly to your team when a person is needed. Built for reception, booking and outbound follow-up workflows.",
    idealFor: "Clinics, agencies, service businesses and teams that miss calls or spend hours on repetitive phone work.",
    outcomes: [
      "24/7 enquiry handling with clear call transcripts",
      "Appointment booking and reminder flows",
      "Smart routing to the right person or queue",
      "Fewer missed leads from after-hours calls",
    ],
    accent: "#f59e0b",
    href: `${STUDIO_URL}/services/ai-voice-agents`,
    image: "/digital/voice-agents.jpg",
  },
  {
    id: "whatsapp-ai-agents",
    name: "WhatsApp AI Agents",
    kind: "AI & automation",
    blurb: "Conversational assistants for customer questions, lead qualification, booking flows and order updates.",
    summary:
      "WhatsApp-native assistants that qualify leads, answer common questions and keep customers updated — without forcing people onto a new app.",
    idealFor: "Retail, hospitality, property and field teams that already chat with customers on WhatsApp.",
    outcomes: [
      "Faster replies to FAQs and order status questions",
      "Lead capture and qualification inside WhatsApp",
      "Booking and confirmation flows customers already use",
      "Handoff to a human when the conversation needs care",
    ],
    accent: "#22c55e",
    href: `${STUDIO_URL}/services/whatsapp-ai-agents`,
    image: "/digital/whatsapp-agents.jpg",
  },
  {
    id: "ai-chatbots",
    name: "AI Chatbots",
    kind: "AI & automation",
    blurb: "Website and application assistants for customer support, knowledge access and guided user journeys.",
    summary:
      "On-site and in-product chat assistants trained on your content so visitors get useful answers, guided journeys and fewer support tickets.",
    idealFor: "Support teams, SaaS products and marketing sites with high repeat questions.",
    outcomes: [
      "Instant answers grounded in your knowledge base",
      "Guided journeys for sales, onboarding and help",
      "Lower ticket volume for common requests",
      "Clear escalation paths to live support",
    ],
    accent: "#67e8f9",
    href: `${STUDIO_URL}/services/ai-chatbots`,
    image: "/digital/chatbots.jpg",
  },
  {
    id: "business-automation",
    name: "Business Automation",
    kind: "AI & automation",
    blurb: "Connected workflows that reduce repetitive work across tools, departments and business processes.",
    summary:
      "Workflow automation that connects the tools you already use — moving data, triggering follow-ups and cutting repetitive admin across teams.",
    idealFor: "Operations, finance and growth teams drowning in copy-paste work between systems.",
    outcomes: [
      "Fewer manual handoffs between apps",
      "Consistent follow-ups and status updates",
      "Clearer ownership of each process step",
      "Time back for higher-value work",
    ],
    accent: "#fb7185",
    href: `${STUDIO_URL}/services/business-automation`,
    image: "/digital/automation.jpg",
  },
  {
    id: "crm-erp-systems",
    name: "CRM & ERP Systems",
    kind: "Software products",
    blurb: "Custom systems for customer relationships, sales, operations, inventory and internal workflows.",
    summary:
      "Purpose-built CRM and ERP platforms shaped around how your business actually sells, delivers and reports — not a rigid off-the-shelf template.",
    idealFor: "Growing companies that have outgrown spreadsheets or generic CRM setups.",
    outcomes: [
      "One place for customers, pipeline and delivery",
      "Inventory and operations visibility",
      "Roles and permissions that match your teams",
      "Reporting that leadership can trust",
    ],
    accent: "#20b2aa",
    href: `${STUDIO_URL}/services/crm-erp-systems`,
    image: "/digital/crm-erp.jpg",
  },
  {
    id: "saas-products",
    name: "SaaS Products",
    kind: "Software products",
    blurb: "Subscription products with clear onboarding, useful dashboards, account management and room to scale.",
    summary:
      "End-to-end SaaS builds — from multi-tenant foundations to billing, onboarding and dashboards — so you can launch a product people can actually use.",
    idealFor: "Founders and product teams shipping a subscription offer or internal platform as a product.",
    outcomes: [
      "Clear signup and onboarding journeys",
      "Account, billing and role management",
      "Dashboards that surface the right metrics",
      "Architecture ready to grow with usage",
    ],
    accent: "#ff7a18",
    href: `${STUDIO_URL}/services/saas-products`,
    image: "/digital/saas.jpg",
  },
  {
    id: "web-applications",
    name: "Web Applications",
    kind: "Software products",
    blurb: "Responsive portals, dashboards, marketplaces and custom business applications built to ship.",
    summary:
      "Custom web apps for portals, marketplaces, admin tools and customer experiences — designed to be fast, maintainable and ready for real users.",
    idealFor: "Businesses that need a tailored web product beyond a brochure site.",
    outcomes: [
      "Responsive experiences across devices",
      "Secure auth and role-based access",
      "Integrations with your existing stack",
      "A product path from MVP to live release",
    ],
    accent: "#38bdf8",
    href: `${STUDIO_URL}/services/web-applications`,
    image: "/digital/web-apps.jpg",
  },
  {
    id: "android-ios-applications",
    name: "Android & iOS Apps",
    kind: "Software products",
    blurb: "Mobile applications with intuitive interfaces, connected backends and thoughtful field journeys.",
    summary:
      "Native-feeling mobile apps for customers and field teams, with solid backends, offline-aware flows where needed and interfaces people can learn quickly.",
    idealFor: "Brands and operators who need a reliable app on iOS and Android.",
    outcomes: [
      "Polished iOS and Android experiences",
      "Connected APIs and push notifications",
      "Field-friendly journeys for on-the-go work",
      "Store-ready builds and release support",
    ],
    accent: "#34d399",
    href: `${STUDIO_URL}/services/android-ios-applications`,
    image: "/digital/mobile-apps.jpg",
  },
  {
    id: "computer-vision-solutions",
    name: "Computer Vision",
    kind: "Connected systems",
    blurb: "Image and video analysis for detection, inspection, recognition and visual business workflows.",
    summary:
      "Vision systems that turn cameras and images into decisions — detection, inspection, recognition and alerts wired into the rest of your operations.",
    idealFor: "Manufacturing, logistics, retail and any team with visual inspection or monitoring needs.",
    outcomes: [
      "Automated detection and classification",
      "Inspection workflows with clear alerts",
      "Recognition for people, products or assets",
      "Integration into dashboards and ops tools",
    ],
    accent: "#a78bfa",
    href: `${STUDIO_URL}/services/computer-vision-solutions`,
    image: "/digital/computer-vision.jpg",
  },
  {
    id: "embedded-systems-iot",
    name: "Embedded Systems & IoT",
    kind: "Connected systems",
    blurb: "Connected-device solutions with sensors, firmware, device communication and monitoring interfaces.",
    summary:
      "Hardware-aware software for sensors, firmware and device fleets — from edge communication through to monitoring interfaces your team can run.",
    idealFor: "Product teams and operators building connected devices or IoT programmes.",
    outcomes: [
      "Reliable device communication and updates",
      "Sensor data pipelines you can act on",
      "Monitoring dashboards for fleet health",
      "Secure pathways from device to cloud",
    ],
    accent: "#f472b6",
    href: `${STUDIO_URL}/services/embedded-systems-iot`,
    image: "/digital/iot.jpg",
  },
  {
    id: "ui-ux-frontend-development",
    name: "UI/UX & Frontend",
    kind: "Design",
    blurb: "User research, interface design, interactive prototypes, design systems and responsive frontend build.",
    summary:
      "Research-led interface design and frontend engineering — prototypes, design systems and production UI that feel clear on every screen size.",
    idealFor: "Teams shipping a product who need both the design and the frontend build done properly.",
    outcomes: [
      "User research and journey mapping",
      "Interactive prototypes for alignment",
      "Reusable design systems",
      "Responsive frontend ready for production",
    ],
    accent: "#e4d2b0",
    href: `${STUDIO_URL}/services/ui-ux-frontend-development`,
    image: "/digital/ui-ux.jpg",
  },
];

export function getStudioDigitalProduct(id: string) {
  return studioDigitalProducts.find((item) => item.id === id);
}

export function studioDigitalProductIds() {
  return studioDigitalProducts.map((item) => item.id);
}

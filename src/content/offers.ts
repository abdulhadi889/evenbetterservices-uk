/** Rotating digital offers. Display “from” in lowercase on the site. */
export type RotatingOffer = {
  id: string;
  label: string;
  price: string;
  blurb: string;
  href: string;
  cta: string;
  accent: string;
};

export const PRICE_EXCLUDES_VAT = "All prices excluding VAT." as const;

export const christmasPromo = {
  active: true,
  title: "Christmas offer",
  discount: "10% off",
  message: "Save 10% on AI and digital services when you enquire this Christmas.",
  href: "/ai-services",
  cta: "Claim Christmas offer",
  /** Countdown target: midnight UK time on Christmas Day (UK is on GMT in December). */
  endsAt: "2026-12-25T00:00:00Z",
} as const;

export const rotatingOffers: RotatingOffer[] = [
  {
    id: "websites",
    label: "Websites",
    price: "from £99",
    blurb: "A clear, mobile-ready site for your business — enquiry form, service pages and room to grow.",
    href: "/ai-services#web-applications",
    cta: "Get a website quote",
    accent: "#38bdf8",
  },
  {
    id: "chatbots",
    label: "Chatbots",
    price: "from £99",
    blurb: "Answer FAQs, capture leads and guide visitors on your site — day and night.",
    href: "/ai-services#ai-chatbots",
    cta: "Add a chatbot",
    accent: "#67e8f9",
  },
  {
    id: "automation",
    label: "Business automation",
    price: "from £99",
    blurb: "Connect the tools you already use and cut repetitive admin across your team.",
    href: "/ai-services#business-automation",
    cta: "Automate a workflow",
    accent: "#fb7185",
  },
  {
    id: "voice",
    label: "AI voice agents",
    price: "from £99",
    blurb: "Handle calls, bookings and follow-ups so fewer enquiries get missed.",
    href: "/ai-services#ai-voice-agents",
    cta: "Explore voice agents",
    accent: "#f59e0b",
  },
  {
    id: "whatsapp",
    label: "WhatsApp AI agents",
    price: "from £99",
    blurb: "Qualify leads and reply to customers where they already message you.",
    href: "/ai-services#whatsapp-ai-agents",
    cta: "Set up WhatsApp AI",
    accent: "#22c55e",
  },
  {
    id: "mobile",
    label: "Mobile apps",
    price: "from £99",
    blurb: "iOS and Android apps with clean journeys for customers or field teams.",
    href: "/ai-services#android-ios-applications",
    cta: "Plan a mobile app",
    accent: "#34d399",
  },
  {
    id: "saas",
    label: "SaaS products",
    price: "from £99",
    blurb: "Subscription products with onboarding, dashboards and room to scale.",
    href: "/ai-services#saas-products",
    cta: "Talk about SaaS",
    accent: "#ff7a18",
  },
];

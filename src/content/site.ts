export const site = {
  name: "Even Better Services",
  domain: "evenbetterservices.uk",
  url: "https://evenbetterservices.uk",
  email: "info@evenbetterservices.uk",
  phone: "07719 418000",
  phoneHref: "tel:+447719418000",
  location: "Greater Manchester, United Kingdom",
  tagline:
    "Your trusted multi-service provider based in the North West of England.",
  description:
    "Even Better Services brings together training, care advice, business growth, holidays, staffing and utilities — supporting families, individuals and businesses across the United Kingdom.",
  sister: {
    label: "Even Better Training",
    href: "https://evenbettertraining.co.uk/",
  },
  social: {
    facebook: "https://www.facebook.com/",
    instagram: "https://www.instagram.com/",
    linkedin: "https://www.linkedin.com/",
  },
} as const;

export const nav = [
  { href: "/services", label: "Services" },
  { href: "/pricing", label: "Pricing" },
  { href: "/about", label: "About" },
  { href: "/faqs", label: "FAQs" },
  { href: "/blog", label: "Journal" },
  { href: "/contact", label: "Contact" },
] as const;

export const homeIntro = {
  title: "Welcome to Even Better Services",
  paragraphs: [
    "Your trusted multi-service provider based in the North West of England, supporting families, individuals and businesses across the United Kingdom.",
    "From accredited training and quality care advice to business growth, family holidays, staffing support and better everyday utilities, we bring all your essential solutions together in one place.",
    "Click any box below to find out more about how we can help you.",
  ],
} as const;

export const aboutCopy = {
  title: "About Even Better Services",
  paragraphs: [
    "Founded on the belief that everyone deserves better-quality, accessible support, Even Better Services brings together a wide range of specialist services under one brand. We work with care providers, growing businesses and families across Greater Manchester and the rest of the UK — focusing on trust, compliance, value and person-centred care in everything we do.",
    "Our team has experience in regulated sectors including supported accommodation and CPD-accredited training, alongside travel, recruitment and business support. Whether you are looking to develop your business, arrange a family break, find quality training or secure better household services, we are here to guide you every step of the way.",
  ],
} as const;

export const contactCopy = {
  title: "Get In Touch",
  intro: "Have a question or want to know more? We’d love to hear from you.",
} as const;

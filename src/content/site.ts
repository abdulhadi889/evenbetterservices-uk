export const site = {
  name: "Even Better Services",
  domain: "evenbetterservices.uk",
  url: "https://evenbetterservices.uk",
  email: "hello@evenbettertraining.co.uk",
  phone: "07719 418000",
  phoneHref: "tel:+447719418000",
  location: "Greater Manchester, United Kingdom",
  tagline:
    "Software, AI and multi-service support based in the North West of England.",
  description:
    "Even Better Services delivers AI, machine learning, computer vision, embedded systems, web and mobile apps — alongside training, care advice, business growth, holidays, staffing and utilities across the United Kingdom.",
  sister: {
    label: "Even Better Training",
    href: "https://evenbettertraining.co.uk/",
  },
  studio: {
    label: "Even Better Studio",
    href: "https://evenbetterservices-studio.vercel.app",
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
    "Your trusted partner for software, AI and multi-service support based in the North West of England — helping families, individuals and businesses across the United Kingdom.",
    "From artificial intelligence, machine learning, computer vision and embedded systems to custom apps, training, care advice, business growth, holidays, staffing and utilities, we bring essential solutions together in one place.",
    "Open any service below to see how we can help you build, grow and run with confidence.",
  ],
} as const;

export const aboutCopy = {
  title: "About Even Better Services",
  paragraphs: [
    "Founded on the belief that everyone deserves better-quality, accessible support, Even Better Services brings specialist services and modern software capability under one brand. We work with care providers, growing businesses, product teams and families across Greater Manchester and the rest of the UK — focusing on trust, compliance, value and clear delivery in everything we do.",
    "Our team combines experience in regulated sectors such as supported accommodation and CPD-accredited training with practical engineering in AI, machine learning, computer vision, embedded systems, web and mobile products. Whether you need a digital product, business support or everyday services, we guide you every step of the way.",
  ],
} as const;

export const contactCopy = {
  title: "Get In Touch",
  intro: "Have a question or want to know more? We’d love to hear from you.",
} as const;

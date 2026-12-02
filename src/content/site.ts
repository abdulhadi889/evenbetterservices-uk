export const site = {
  name: "Even Better Services",
  domain: "evenbetterservices.uk",
  url: "https://evenbetterservices.uk",
  email: "info@evenbetterservices.uk",
  phone: "07719 418000",
  phoneHref: "tel:+447719418000",
  location: "Greater Manchester, United Kingdom",
  tagline:
    "Training, business growth, products and AI — based in the North West of England.",
  description:
    "Even Better Services brings together Even Better Training, Even Better Business, EBST and EBP — supporting people and organisations across the United Kingdom.",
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
    "Your trusted partner for four focused businesses based in the North West of England — helping families, individuals and companies across the United Kingdom.",
    "Even Better Training, Even Better Business, EBST and EBP sit under one team, so you get clear support without being passed between unrelated companies.",
    "Open any business below to see how we can help you learn, grow, buy and build with confidence.",
  ],
} as const;

export const aboutCopy = {
  title: "About Even Better Services",
  paragraphs: [
    "Founded on the belief that everyone deserves better-quality, accessible support, Even Better Services brings Training, Business, EBST and EBP under one brand. We work with learners, growing companies, households and product teams across Greater Manchester and the rest of the UK — focusing on trust, value and clear delivery.",
    "Whether you need CPD-accredited training, business growth support, everyday products or practical software and technology, we guide you every step of the way.",
  ],
} as const;

export const contactCopy = {
  title: "Get In Touch",
  intro: "Have a question or want to know more? We’d love to hear from you.",
} as const;

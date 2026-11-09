export const site = {
  name: "Even Better Services",
  domain: "evenbetterservices.uk",
  url: "https://evenbetterservices.uk",
  email: "hello@evenbetterservices.uk",
  location: "Greater Manchester, United Kingdom",
  tagline: "AI, software, and IoT delivery for ambitious employers.",
  description:
    "Even Better Services builds AI automation, computer vision, apps, IoT, and edge systems for UK employers who need production-ready technology.",
  sister: {
    label: "Positive Futures Training",
    href: "https://evenbettertraining.co.uk",
  },
} as const;

export const nav = [
  { href: "/about", label: "About Us" },
  { href: "/services", label: "Our Services" },
  { href: "/blog", label: "Blogs" },
  { href: "/faqs", label: "FAQs" },
  { href: "/contact", label: "Contacts" },
] as const;

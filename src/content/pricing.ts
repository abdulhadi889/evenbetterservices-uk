export const pricingIntro = {
  title: "Clear fees. Agreed before we start.",
  lede: "Even Better Services does not use a single public rate card, and this site is not an equipment-hire business. Each service is a different kind of work, so the fee is written down for that brief — never guessed from a generic tariff.",
} as const;

export const quoteShapes = [
  {
    name: "A focused piece of help",
    examples: "A utility comparison, a document review, or a short planning call.",
    fee: "A fixed fee for a defined outcome.",
    accent: "#0e7c74",
  },
  {
    name: "A scoped project",
    examples: "Care registration support, a holiday plan, or a growth roadmap.",
    fee: "A written project fee with stages and what is included.",
    accent: "#e24b2c",
  },
  {
    name: "Ongoing support",
    examples: "Back-office admin, CPD tracking, or regular staffing cover.",
    fee: "A monthly or retainer fee, reviewed as the workload changes.",
    accent: "#e39b12",
  },
] as const;

export const quoteIncludes = [
  "The outcome you are buying, in plain language",
  "What is included, and what would be a separate quote",
  "Timing, and who you will hear from",
  "The fee, when it is due, and how to pause or stop",
] as const;

export const pricingNotes = [
  {
    title: "Training courses",
    body: "CPD course fees are set by Even Better Training and vary by course. Current courses and prices live on evenbettertraining.co.uk, not on a shared equipment or day-rate table.",
  },
  {
    title: "Holidays and travel",
    body: "Holiday costs depend on dates, group size, and the trip. We confirm supplier costs and our planning fee before you commit.",
  },
  {
    title: "Care, business, staffing and utilities",
    body: "Advisory, products, recruitment and switching support are quoted to the organisation or household. We do not publish a flat national price, because the work is not flat.",
  },
] as const;

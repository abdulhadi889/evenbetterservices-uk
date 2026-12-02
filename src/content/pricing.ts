export const pricingIntro = {
  title: "Clear fees. Agreed before we start.",
  lede: "Even Better Services does not use a single public rate card. Each business quotes the work in writing for that brief — never guessed from a generic tariff.",
} as const;

export const quoteShapes = [
  {
    name: "A focused piece of help",
    examples: "A short planning call, a product enquiry, or a scoped AI consult.",
    fee: "A fixed fee for a defined outcome.",
    accent: "#19e3c4",
  },
  {
    name: "A scoped project",
    examples: "A growth roadmap, a software build, or a product launch plan.",
    fee: "A written project fee with stages and what is included.",
    accent: "#ff7a3d",
  },
  {
    name: "Ongoing support",
    examples: "Retainer business support or ongoing AI and product work.",
    fee: "A monthly or retainer fee, reviewed as the workload changes.",
    accent: "#a855f7",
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
    body: "CPD course fees are set by Even Better Training and vary by course. Current courses and prices live on evenbettertraining.co.uk.",
  },
  {
    title: "Business and products",
    body: "Business support and product ranges are quoted to the organisation or household. We confirm the fee before you commit.",
  },
  {
    title: "AI and software",
    body: "AI and software projects are scoped to your brief. You get a written fee for the outcome — not an open-ended day rate by default.",
  },
] as const;

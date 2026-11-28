export type ProductItem = {
  id: string;
  name: string;
  blurb: string;
  tag: string;
  accent: string;
  group: "household" | "business";
};

/** Featured product ranges shown in the Services experience. */
export const products: ProductItem[] = [
  {
    id: "home-essentials",
    name: "Home essentials",
    blurb: "Everyday household staples selected for quality and fair pricing.",
    tag: "Household",
    accent: "#34d399",
    group: "household",
  },
  {
    id: "family-care",
    name: "Family care packs",
    blurb: "Family-friendly goods for busy homes that want reliable basics.",
    tag: "Household",
    accent: "#5eead4",
    group: "household",
  },
  {
    id: "wellbeing",
    name: "Wellbeing favourites",
    blurb: "Practical personal-care and wellbeing picks for day-to-day use.",
    tag: "Household",
    accent: "#2dd4bf",
    group: "household",
  },
  {
    id: "compliance-packs",
    name: "Compliance packs",
    blurb: "Documentation and resource packs that help SMEs stay organised.",
    tag: "Business",
    accent: "#67e8f9",
    group: "business",
  },
  {
    id: "office-kit",
    name: "Office starter kits",
    blurb: "Operational and office essentials for small-to-medium teams.",
    tag: "Business",
    accent: "#38bdf8",
    group: "business",
  },
  {
    id: "ops-supplies",
    name: "Ops supplies",
    blurb: "Reliable day-to-day supplies sourced for value and consistency.",
    tag: "Business",
    accent: "#60a5fa",
    group: "business",
  },
];

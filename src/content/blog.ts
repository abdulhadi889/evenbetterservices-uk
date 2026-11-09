export type BlogPost = {
  slug: string;
  title: string;
  excerpt: string;
  date: string;
  readingMinutes: number;
  tags: string[];
  body: string[];
};

export const posts: BlogPost[] = [
  {
    slug: "ai-automation-that-survives-first-contact",
    title: "AI automation that survives first contact with operations",
    excerpt:
      "Most automation demos die in the inbox queue. Here is how we design workflows employers can actually run.",
    date: "2026-10-14",
    readingMinutes: 6,
    tags: ["AI Automation", "Operations"],
    body: [
      "Pretty demos are easy. Production automation is a different sport. The moment a workflow meets real tickets, messy PDFs, and staff who are already overloaded, brittle glue code falls apart.",
      "We start with exceptions, not happy paths. Which cases need a human? What does a good hand-off look like? How do you measure time saved without gaming the metric?",
      "Then we instrument everything. Retries, audit logs, and clear ownership turn automation from a science project into an operational asset. Employers do not need another pilot — they need a system that still works on a Monday morning in January.",
      "If you are evaluating AI automation for your organisation, ask vendors how they handle failure. The answer tells you more than any feature list.",
    ],
  },
  {
    slug: "edge-ai-when-the-cloud-is-not-enough",
    title: "When the cloud is not enough: a practical edge AI checklist",
    excerpt:
      "Latency, privacy, and bandwidth push intelligence to the device. Use this checklist before you commit hardware.",
    date: "2026-09-22",
    readingMinutes: 5,
    tags: ["Edge AI", "IoT"],
    body: [
      "Edge AI is not a fashion choice. It is a response to constraints: sites that cannot stream video all day, factories that need sub-second reactions, or environments where data must stay on premises.",
      "Before buying boards, define the decision the model must make and the cost of being wrong. That frames accuracy targets and human override design.",
      "Next, measure the real operating envelope — temperature, power, connectivity drops, and who will physically service the device. Model quality means little if OTA updates are impossible.",
      "Finally, plan hybrid sync. Edge inference can still report summaries, alerts, and health to the cloud without shipping every frame. That balance is usually where programmes succeed.",
    ],
  },
  {
    slug: "choosing-an-ai-agent-partner",
    title: "Choosing an AI agent partner without the theatre",
    excerpt:
      "Agents can book meetings or quietly break policy. Here is how employers should evaluate builders.",
    date: "2026-08-05",
    readingMinutes: 7,
    tags: ["AI Agents", "Procurement"],
    body: [
      "AI agents are powerful because they take action. That is also why they need sharper procurement than chatbots.",
      "Ask for tool inventories, permission models, and evaluation harnesses. A partner who cannot explain how an agent is scored on your tasks is guessing.",
      "Insist on escalation paths. When confidence is low, who gets the case? How is the decision logged for audit? Employers in the UK increasingly need that paper trail.",
      "Even Better Services builds agents with those controls first — then we make them helpful. The theatre can wait; reliability cannot.",
    ],
  },
  {
    slug: "from-shopify-theme-to-commerce-system",
    title: "From Shopify theme to commerce system",
    excerpt:
      "When growth outpaces templates, the storefront becomes a product. Here is what to invest in next.",
    date: "2026-07-18",
    readingMinutes: 4,
    tags: ["Shopify", "Commerce"],
    body: [
      "Templates get brands live. Systems keep them competitive. As catalogue complexity and channel volume rise, theme tweaks stop being enough.",
      "We look at checkout friction, search relevance, merchandising workflows, and the integrations that stop stock and fulfilment from fighting each other.",
      "Performance is part of brand. A slow PDP is a silent discount you did not approve. Treat Core Web Vitals and image strategy as commercial work, not a late polish pass.",
      "If your Shopify store is carrying the business, it deserves the same engineering discipline as any other customer product.",
    ],
  },
];

export function getPost(slug: string) {
  return posts.find((p) => p.slug === slug);
}

export function postSlugs() {
  return posts.map((p) => p.slug);
}

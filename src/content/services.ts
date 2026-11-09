export type Service = {
  slug: string;
  name: string;
  short: string;
  summary: string;
  outcomes: string[];
  idealFor: string;
  accent: string;
};

export const services: Service[] = [
  {
    slug: "ai-automation-services",
    name: "AI Automation Services",
    short: "Remove repetitive work with reliable AI workflows.",
    summary:
      "We design and ship automation that connects your tools, documents, and teams — so staff spend time on decisions, not copy-paste. From intake and triage to reporting and hand-offs, every workflow is measurable and maintainable.",
    outcomes: [
      "Mapped process inventory and automation candidates",
      "Production workflows with logging, retries, and human review gates",
      "Dashboards that show time saved and exception rates",
    ],
    idealFor: "Operations, shared services, and customer support leaders",
    accent: "#1faa6c",
  },
  {
    slug: "computer-vision",
    name: "Computer Vision",
    short: "See, classify, and act on visual data at scale.",
    summary:
      "Custom vision systems for inspection, safety, inventory, and document understanding. We handle data strategy, model training, evaluation, and deployment on cloud or edge hardware.",
    outcomes: [
      "Dataset strategy and labelling guidance",
      "Models tuned for your environment and lighting",
      "API or edge runtime with monitoring and drift alerts",
    ],
    idealFor: "Manufacturing, logistics, facilities, and field operations",
    accent: "#2bb673",
  },
  {
    slug: "ai-ml-development",
    name: "AI / ML Development",
    short: "Custom models and predictive systems that earn their keep.",
    summary:
      "End-to-end machine learning delivery — problem framing, feature design, training, evaluation, and MLOps. We build systems employers can trust in regulated and commercial settings.",
    outcomes: [
      "Clear problem statement and success metrics",
      "Train/eval pipelines with reproducible experiments",
      "Serving layer with versioning and rollback",
    ],
    idealFor: "Product, data, and transformation teams",
    accent: "#3dd68c",
  },
  {
    slug: "web-mobile-app-development",
    name: "Web & Mobile App Development",
    short: "Polished products your customers and staff actually use.",
    summary:
      "Modern web and mobile applications with clean architecture, strong UX, and deploy pipelines that scale. We ship employer portals, customer apps, and internal tools that feel premium.",
    outcomes: [
      "Product discovery and interaction design",
      "Responsive web and native/hybrid mobile builds",
      "CI/CD, observability, and handover docs",
    ],
    idealFor: "Founders, digital product owners, and HR/ops platforms",
    accent: "#1f8a5b",
  },
  {
    slug: "iot-product-development",
    name: "IoT Product Development",
    short: "Connected devices from prototype to production.",
    summary:
      "Hardware-aware product engineering: sensors, connectivity, cloud backends, and the operational story around them. We help you go from concept to pilots and manufacturing-ready design.",
    outcomes: [
      "Architecture for devices, gateways, and cloud",
      "Firmware and connectivity prototypes",
      "Pilot programmes with field feedback loops",
    ],
    idealFor: "Hardware startups and industrial innovators",
    accent: "#149e6a",
  },
  {
    slug: "shopify-development",
    name: "Shopify Development",
    short: "Commerce experiences that convert and scale.",
    summary:
      "Custom Shopify themes, apps, and integrations for brands that have outgrown templates. Performance, checkout flow, and back-office automation are first-class concerns.",
    outcomes: [
      "Theme and storefront customisation",
      "Apps and ERP/CRM integrations",
      "Performance and conversion hardening",
    ],
    idealFor: "Retail and DTC brands selling at volume",
    accent: "#26b87a",
  },
  {
    slug: "ai-agent-development",
    name: "AI Agent Development",
    short: "Agents that take action across your stack — safely.",
    summary:
      "We build tool-using agents for research, support, ops, and internal knowledge work. Guardrails, evaluation, and audit trails come standard so employers stay in control.",
    outcomes: [
      "Agent design with scoped tools and permissions",
      "Evaluation harness for quality and safety",
      "Deployed assistants with logging and escalation paths",
    ],
    idealFor: "Knowledge-heavy teams and service organisations",
    accent: "#34c98a",
  },
  {
    slug: "iot-dashboard-development",
    name: "IoT Dashboard Development",
    short: "Live operational pictures your teams can act on.",
    summary:
      "Real-time dashboards for device fleets, energy, assets, and environments. We make telemetry useful — alerts, trends, and role-aware views — not just charts for the sake of charts.",
    outcomes: [
      "Ingest pipelines from devices and gateways",
      "Role-based live and historical views",
      "Alerting rules and exportable reporting",
    ],
    idealFor: "Facilities, energy, and fleet operators",
    accent: "#1aa56a",
  },
  {
    slug: "edge-ai-development",
    name: "Edge AI Development",
    short: "Intelligence where latency, privacy, or bandwidth matter.",
    summary:
      "On-device and on-prem inference for sites that cannot rely on the cloud alone. We optimise models for constrained hardware and keep updates controlled.",
    outcomes: [
      "Model compression and hardware targeting",
      "Edge runtime with remote update strategy",
      "Hybrid cloud sync where it adds value",
    ],
    idealFor: "Sites with privacy, offline, or low-latency needs",
    accent: "#2fc47f",
  },
  {
    slug: "firmware-development",
    name: "Firmware Development",
    short: "Reliable embedded software for real-world devices.",
    summary:
      "Bare-metal and RTOS firmware with careful power, connectivity, and OTA design. We treat firmware as a product — tested, versioned, and supportable in the field.",
    outcomes: [
      "Board bring-up and peripheral drivers",
      "Secure boot and OTA update paths",
      "Test harnesses and production flashing guidance",
    ],
    idealFor: "IoT and hardware product companies",
    accent: "#18b574",
  },
];

export function getService(slug: string) {
  return services.find((s) => s.slug === slug);
}

export function serviceSlugs() {
  return services.map((s) => s.slug);
}

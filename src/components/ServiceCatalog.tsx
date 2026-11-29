import { FadeIn } from "@/components/FadeIn";
import { ServiceGrid } from "@/components/ServiceGrid";
import { businessServices, softwareServices } from "@/content/services";

const groups = [
  {
    id: "software",
    eyebrow: "Software & AI",
    title: "Build smarter with",
    highlight: "software & AI.",
    copy: "AI, machine learning, vision, embedded systems, apps and cloud — engineered for real teams.",
    items: softwareServices,
    tone: "",
  },
  {
    id: "everyday",
    eyebrow: "Everyday services",
    title: "Practical help for",
    highlight: "people & business.",
    copy: "Training, care, growth, travel, staffing, products and utilities — open any card for the full detail.",
    items: businessServices,
    tone: "is-violet",
  },
];

/** Every service, grouped into Software & AI and Everyday services. */
export function ServiceCatalog() {
  return (
    <div className="space-y-20 sm:space-y-24">
      {groups.map((group) => (
        <div key={group.id} id={group.id} className="scroll-mt-28">
          <FadeIn className="flex flex-col gap-4 lg:flex-row lg:items-end lg:justify-between">
            <div className="max-w-2xl">
              <p className={`eyebrow ${group.tone}`}>
                {group.eyebrow} · {group.items.length}
              </p>
              <h2 className="display mt-4 text-4xl sm:text-5xl">
                {group.title}{" "}
                <span className={group.tone ? "text-gradient-violet" : "text-gradient"}>{group.highlight}</span>
              </h2>
            </div>
            <p className="max-w-md text-base leading-relaxed text-muted">{group.copy}</p>
          </FadeIn>
          <div className="mt-10">
            <ServiceGrid services={group.items} />
          </div>
        </div>
      ))}
    </div>
  );
}

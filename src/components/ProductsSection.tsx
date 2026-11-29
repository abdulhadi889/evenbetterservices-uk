import { FadeIn } from "@/components/FadeIn";
import { ProductShowcase } from "@/components/ProductShowcase";

const blocks = [
  {
    id: "household-products",
    title: "Even Better Products",
    copy: "Family-friendly goods and everyday household staples.",
    group: "household" as const,
    accent: "#f472b6",
  },
  {
    id: "business-products",
    title: "Even Better Business Products",
    copy: "Compliance packs and operational supplies for growing teams.",
    group: "business" as const,
    accent: "#eab308",
  },
];

export function ProductsSection() {
  return (
    <section id="products" className="section section-glow">
      <div className="shell">
        <FadeIn className="max-w-2xl">
          <p className="eyebrow is-orange">Product ranges</p>
          <h2 className="display mt-4 text-4xl sm:text-5xl">Household and business ranges that feel considered.</h2>
          <p className="lead mt-4">
            From family essentials to SME compliance packs — practical products connected to the services people
            already trust us for.
          </p>
        </FadeIn>

        {blocks.map((block) => (
          <div key={block.id} id={block.id} className="mt-12 scroll-mt-28">
            <div className="mb-5 flex items-center gap-3">
              <span className="h-2.5 w-2.5 rounded-full" style={{ background: block.accent, boxShadow: `0 0 12px ${block.accent}` }} />
              <div>
                <h3 className="text-sm font-extrabold uppercase tracking-[0.16em]" style={{ color: block.accent }}>
                  {block.title}
                </h3>
                <p className="mt-1 text-sm text-muted">{block.copy}</p>
              </div>
            </div>
            <ProductShowcase group={block.group} />
          </div>
        ))}
      </div>
    </section>
  );
}

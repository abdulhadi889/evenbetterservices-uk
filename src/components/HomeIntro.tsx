import type { CSSProperties } from "react";

const pillars = [
  {
    title: "Services",
    copy: "Training, care, growth, travel, staffing and utilities — practical help under one brand.",
    accent: "#ff7a18",
    href: "#services",
  },
  {
    title: "AI services",
    copy: "Websites, chatbots, automation and more — from £99. All prices excluding VAT.",
    accent: "#34d399",
    href: "/ai-services",
  },
  {
    title: "Product ranges",
    copy: "Household essentials and business product packs chosen for quality and day-to-day usefulness.",
    accent: "#67e8f9",
    href: "#products",
  },
] as const;

export function HomeIntro({ paragraphs }: { paragraphs: string[] }) {
  return (
    <section className="home-intro">
      <div className="mx-auto max-w-6xl px-5 py-14 sm:px-8 sm:py-16">
        <div className="max-w-2xl">
          <p className="text-sm font-medium text-[#e4d2b0]">What we offer</p>
          <h2 className="display mt-3 text-3xl text-white sm:text-4xl">
            Services, AI offers and everyday ranges.
          </h2>
          <p className="mt-4 text-base leading-relaxed text-[#c3ccc8]">{paragraphs[0]}</p>
        </div>

        <div className="mt-10 grid gap-4 md:grid-cols-3">
          {pillars.map((item) => (
            <a key={item.title} href={item.href} className="home-intro-card" style={{ "--accent": item.accent } as CSSProperties}>
              <p className="text-xs font-semibold uppercase tracking-[0.16em]" style={{ color: item.accent }}>
                {item.title}
              </p>
              <p className="mt-3 text-sm leading-relaxed text-white/70">{item.copy}</p>
              <span className="mt-5 inline-flex text-sm font-semibold text-white">
                See more →
              </span>
            </a>
          ))}
        </div>
      </div>
    </section>
  );
}

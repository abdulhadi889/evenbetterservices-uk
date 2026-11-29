import type { Metadata } from "next";
import type { CSSProperties } from "react";
import { Button } from "@/components/Button";
import { CtaBand } from "@/components/CtaBand";
import { FadeIn } from "@/components/FadeIn";
import { PageHero } from "@/components/PageHero";
import { services } from "@/content/services";
import { aboutCopy, site } from "@/content/site";

export const metadata: Metadata = {
  title: "About",
  description: aboutCopy.paragraphs[0],
};

const values = [
  { title: "Trust", copy: "Say what will happen, then do that. Families and operators should not have to chase an update.", accent: "#19e3c4" },
  { title: "Compliance", copy: "Care and training carry real duties. We treat standards as part of the work, not a footnote.", accent: "#22d3ee" },
  { title: "Value", copy: "Better quality should be reachable. Fees are scoped so you are not paying for work you did not ask for.", accent: "#a855f7" },
  { title: "Person-centred", copy: "Residents, families, learners and staff come before the brochure. The plan should fit the people in it.", accent: "#ff7a3d" },
];

export default function AboutPage() {
  const facts = [
    ["Base", "Greater Manchester"],
    ["Reach", "United Kingdom"],
    ["Offer", `${services.length} services`],
    ["Phone", site.phone],
  ];

  return (
    <>
      <PageHero eyebrow="About" title={aboutCopy.title} description={site.tagline}>
        <div className="flex flex-wrap items-center gap-4">
          <Button href="/contact">Get in touch</Button>
          <Button href="/services" variant="secondary">
            Our services
          </Button>
        </div>
      </PageHero>

      <section className="shell -mt-px py-10">
        <div className="grid grid-cols-2 gap-3 sm:grid-cols-4">
          {facts.map(([label, value]) => (
            <div key={label} className="card px-5 py-4">
              <p className="text-xs font-bold uppercase tracking-[0.16em] text-teal">{label}</p>
              <p className="mt-1 font-bold text-white">{value}</p>
            </div>
          ))}
        </div>
      </section>

      <section className="section pt-8">
        <div className="shell grid gap-10 lg:grid-cols-[1.1fr_0.9fr]">
          <FadeIn className="space-y-5 text-base leading-relaxed text-soft sm:text-lg">
            {aboutCopy.paragraphs.map((paragraph) => (
              <p key={paragraph}>{paragraph}</p>
            ))}
            <div className="flex flex-wrap gap-5 pt-2">
              <a className="link font-bold" href={`mailto:${site.email}`}>
                {site.email}
              </a>
              <a className="link font-bold" href={site.phoneHref}>
                {site.phone}
              </a>
            </div>
          </FadeIn>
          <FadeIn delay={0.08}>
            <aside className="cta-band h-full p-8">
              <p className="eyebrow is-orange">How we work</p>
              <p className="display mt-5 text-3xl sm:text-4xl">
                Listen, write it down, <span className="text-gradient">then deliver.</span>
              </p>
              <p className="mt-5 text-sm leading-relaxed text-soft">
                A first conversation is free of obligation. Paid work starts only after you have a written scope and fee.
              </p>
            </aside>
          </FadeIn>
        </div>
      </section>

      <section className="section section-glow pt-0">
        <div className="shell">
          <FadeIn>
            <p className="eyebrow is-violet">Our values</p>
            <h2 className="display mt-4 text-4xl sm:text-5xl">What guides the work.</h2>
          </FadeIn>
          <div className="mt-10 grid gap-4 md:grid-cols-2">
            {values.map((item) => (
              <article key={item.title} className="card card-hover p-7" style={{ "--accent": item.accent } as CSSProperties}>
                <span className="block h-1 w-12 rounded-full" style={{ background: item.accent, boxShadow: `0 0 14px ${item.accent}` }} />
                <h3 className="mt-5 text-2xl font-extrabold text-white">{item.title}</h3>
                <p className="mt-2 text-sm leading-relaxed text-muted sm:text-base">{item.copy}</p>
              </article>
            ))}
          </div>
        </div>
      </section>

      <CtaBand
        title="Talk to the Greater Manchester team."
        description={`Email ${site.email} or call ${site.phone}.`}
        primaryLabel="Contact us"
        secondaryHref="/services"
        secondaryLabel="Services"
      />
    </>
  );
}

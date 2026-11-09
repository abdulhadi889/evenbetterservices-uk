import type { Metadata } from "next";
import { Button } from "@/components/Button";
import { CtaBand } from "@/components/CtaBand";
import { PageHero } from "@/components/PageHero";
import { Reveal } from "@/components/Reveal";
import { StatStrip } from "@/components/StatStrip";
import { Stagger } from "@/components/Stagger";
import { VisualPanel } from "@/components/VisualPanel";
import { site } from "@/content/site";

export const metadata: Metadata = {
  title: "About Us",
  description: `${site.name} delivers AI, software, and IoT for UK employers.`,
};

const values = [
  { n: "01", title: "Outcomes", copy: "Ship what survives Monday." },
  { n: "02", title: "Hireable code", copy: "Your next engineer can extend it." },
  { n: "03", title: "Secure by default", copy: "Least privilege from day one." },
  { n: "04", title: "Clean handover", copy: "Docs and runbooks included." },
];

export default function AboutPage() {
  return (
    <div className="bg-ink">
      <PageHero
        eyebrow="About Us"
        title="Technology that holds up."
        description="Production systems for ambitious employers."
        compact
      >
        <div className="flex flex-wrap gap-3">
          <Button href="/contact">Work with us</Button>
          <Button href="/services" variant="secondary">
            Catalogue
          </Button>
        </div>
      </PageHero>

      <StatStrip
        items={[
          { label: "Base", value: "Greater Manchester" },
          { label: "Reach", value: "UK + remote" },
          { label: "Focus", value: "Production" },
          { label: "Stack", value: "AI · Apps · IoT" },
        ]}
      />

      <section className="mx-auto max-w-6xl px-5 py-16 sm:px-8 sm:py-24">
        <div className="grid gap-10 lg:grid-cols-[1.05fr_0.95fr] lg:items-center lg:gap-14">
          <Reveal>
            <p className="font-[family-name:var(--font-mono)] text-[11px] font-medium uppercase tracking-[0.2em] text-metal">
              Who we are
            </p>
            <p className="prose-pull mt-4 text-3xl text-ink-text sm:text-4xl">
              One partner across AI, software, and IoT.
            </p>
            <p className="mt-5 max-w-lg text-base font-light leading-relaxed text-muted">
              Based in Greater Manchester. Sister brand: Positive Futures Training.
            </p>
            <div className="mt-8">
              <Button href={site.sister.href} variant="ghost">
                Visit sister site →
              </Button>
            </div>
          </Reveal>
          <Reveal delay={0.08}>
            <VisualPanel
              label="Studio"
              title="Craft without theatre."
              className="min-h-[280px]"
            />
          </Reveal>
        </div>
      </section>

      <section className="border-y border-white/[0.06] bg-ink-elevated">
        <div className="mx-auto max-w-6xl px-5 py-16 sm:px-8 sm:py-24">
          <Reveal>
            <p className="font-[family-name:var(--font-mono)] text-[11px] font-medium uppercase tracking-[0.2em] text-metal">
              Principles
            </p>
            <h2 className="mt-3 font-[family-name:var(--font-display)] text-4xl tracking-tight text-ink-text sm:text-5xl">
              How we work.
            </h2>
          </Reveal>
          <Stagger className="mt-10 grid gap-3 md:grid-cols-2" stagger={0.08}>
            {values.map((item) => (
              <article
                key={item.n}
                className="rounded-2xl border border-white/[0.06] bg-panel p-6 transition hover:border-green/35"
              >
                <p className="font-[family-name:var(--font-mono)] text-xs font-medium tracking-[0.16em] text-metal">
                  {item.n}
                </p>
                <h3 className="mt-3 font-[family-name:var(--font-display)] text-2xl text-ink-text">
                  {item.title}
                </h3>
                <p className="mt-2 text-sm font-light text-muted">{item.copy}</p>
              </article>
            ))}
          </Stagger>
        </div>
      </section>

      <CtaBand
        title="Ready to talk?"
        description={`Email ${site.email}`}
        primaryLabel="Contact"
        secondaryHref="/services"
        secondaryLabel="Catalogue"
      />
    </div>
  );
}

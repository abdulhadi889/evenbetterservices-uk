import type { Metadata } from "next";
import { Button } from "@/components/Button";
import { CtaBand } from "@/components/CtaBand";
import { PageHero } from "@/components/PageHero";
import { Reveal } from "@/components/Reveal";
import { StatStrip } from "@/components/StatStrip";
import { Stagger } from "@/components/Stagger";
import { VisualPanel } from "@/components/VisualPanel";
import { aboutCopy, site } from "@/content/site";

export const metadata: Metadata = {
  title: "About",
  description: aboutCopy.paragraphs[0],
};

const values = [
  { n: "01", title: "Trust", copy: "Reliable support families and businesses can count on." },
  { n: "02", title: "Compliance", copy: "Standards-aware work across care and training." },
  { n: "03", title: "Value", copy: "Accessible, better-quality services without waste." },
  { n: "04", title: "Person-centred", copy: "People first in care, travel, staffing and more." },
];

export default function AboutPage() {
  return (
    <div className="bg-ink">
      <PageHero
        eyebrow="About"
        title={aboutCopy.title}
        description={site.tagline}
        compact
      >
        <div className="flex flex-wrap gap-3">
          <Button href="/contact">Get in touch</Button>
          <Button href="/services" variant="secondary">
            Our services
          </Button>
        </div>
      </PageHero>

      <StatStrip
        items={[
          { label: "Base", value: "Greater Manchester" },
          { label: "Reach", value: "UK-wide" },
          { label: "Focus", value: "Multi-service" },
          { label: "Contact", value: site.phone },
        ]}
      />

      <section className="mx-auto max-w-6xl px-5 dense-section sm:px-8">
        <div className="grid gap-10 lg:grid-cols-[1.05fr_0.95fr] lg:items-center lg:gap-14">
          <Reveal>
            <p className="font-[family-name:var(--font-mono)] text-[11px] font-medium uppercase tracking-[0.2em] text-metal">
              Who we are
            </p>
            <div className="mt-5 max-w-xl space-y-4 text-base font-light leading-relaxed text-muted sm:text-lg">
              {aboutCopy.paragraphs.map((paragraph) => (
                <p key={paragraph}>{paragraph}</p>
              ))}
            </div>
            <div className="mt-8 flex flex-wrap gap-4">
              <a
                href={`mailto:${site.email}`}
                className="text-sm font-semibold text-green-bright hover:text-metal-soft"
              >
                {site.email}
              </a>
              <a
                href={site.phoneHref}
                className="text-sm font-semibold text-ink-text hover:text-green-bright"
              >
                {site.phone}
              </a>
            </div>
          </Reveal>
          <Reveal delay={0.08}>
            <VisualPanel
              label="Brand"
              title="Better support, one place."
              className="min-h-[280px]"
            />
          </Reveal>
        </div>
      </section>

      <section className="border-y border-white/[0.06] bg-ink-elevated">
        <div className="mx-auto max-w-6xl px-5 dense-section sm:px-8">
          <Reveal>
            <p className="font-[family-name:var(--font-mono)] text-[11px] font-medium uppercase tracking-[0.2em] text-metal">
              Focus
            </p>
            <h2 className="mt-3 font-[family-name:var(--font-display)] text-4xl tracking-tight text-ink-text sm:text-5xl">
              What guides us.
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
        title="Get In Touch"
        description={`Email ${site.email} or call ${site.phone}.`}
        primaryLabel="Contact"
        secondaryHref="/services"
        secondaryLabel="Services"
      />
    </div>
  );
}

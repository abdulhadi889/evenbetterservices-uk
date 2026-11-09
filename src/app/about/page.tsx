import type { Metadata } from "next";
import Link from "next/link";
import { CtaBand } from "@/components/CtaBand";
import { PageHero } from "@/components/PageHero";
import { Reveal } from "@/components/Reveal";
import { Stagger } from "@/components/Stagger";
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

const pillars = [
  { label: "Base", value: "Greater Manchester" },
  { label: "Reach", value: "UK + remote" },
  { label: "Focus", value: "Production" },
  { label: "Stack", value: "AI · Apps · IoT" },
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
        <Link
          href="/contact"
          className="inline-flex rounded-full bg-green px-6 py-3 text-sm font-semibold text-white transition hover:bg-green-bright"
        >
          Work with us
        </Link>
      </PageHero>

      <section className="border-y border-white/10 bg-ink-elevated text-white">
        <Stagger className="mx-auto grid max-w-6xl gap-8 px-5 py-10 sm:grid-cols-2 sm:px-8 lg:grid-cols-4">
          {pillars.map((item) => (
            <div key={item.label}>
              <p className="font-[family-name:var(--font-mono)] text-xs font-semibold uppercase tracking-[0.2em] text-white/45">
                {item.label}
              </p>
              <p className="mt-2 font-[family-name:var(--font-display)] text-lg font-bold">
                {item.value}
              </p>
            </div>
          ))}
        </Stagger>
      </section>

      <section className="mx-auto max-w-6xl px-5 py-16 sm:px-8 sm:py-24">
        <div className="grid gap-10 lg:grid-cols-[1.1fr_0.9fr] lg:gap-14">
          <Reveal>
            <p className="font-[family-name:var(--font-mono)] text-xs font-semibold uppercase tracking-[0.2em] text-green-bright">
              Who we are
            </p>
            <p className="prose-pull mt-4 text-2xl text-white sm:text-3xl">
              One partner across AI, software, and IoT.
            </p>
            <p className="mt-5 max-w-lg text-base text-muted">
              Based in Greater Manchester. Sister brand: Positive Futures Training.
            </p>
          </Reveal>
          <Reveal delay={0.08}>
            <div className="rounded-2xl border border-white/10 bg-panel p-7">
              <p className="font-[family-name:var(--font-mono)] text-xs font-semibold uppercase tracking-[0.2em] text-muted">
                Sister brand
              </p>
              <p className="mt-3 font-[family-name:var(--font-display)] text-xl font-bold text-white">
                Positive Futures Training
              </p>
              <a
                href={site.sister.href}
                className="mt-5 inline-flex text-sm font-semibold text-green-bright hover:text-white"
              >
                Visit →
              </a>
            </div>
          </Reveal>
        </div>
      </section>

      <section className="border-y border-white/10 bg-ink-elevated">
        <div className="mx-auto max-w-6xl px-5 py-16 sm:px-8 sm:py-24">
          <Reveal>
            <p className="font-[family-name:var(--font-mono)] text-xs font-semibold uppercase tracking-[0.2em] text-green-bright">
              Principles
            </p>
            <h2 className="mt-3 font-[family-name:var(--font-display)] text-3xl font-bold tracking-tight text-white sm:text-4xl">
              How we work.
            </h2>
          </Reveal>
          <Stagger className="mt-10 grid gap-3 md:grid-cols-2" stagger={0.08}>
            {values.map((item) => (
              <article
                key={item.n}
                className="rounded-2xl border border-white/10 bg-panel p-5 transition hover:border-green/40"
              >
                <p className="font-[family-name:var(--font-mono)] text-xs font-semibold tracking-[0.16em] text-green-bright">
                  {item.n}
                </p>
                <h3 className="mt-2 font-[family-name:var(--font-display)] text-xl font-bold text-white">
                  {item.title}
                </h3>
                <p className="mt-1 text-sm text-muted">{item.copy}</p>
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
        secondaryLabel="Services"
      />
    </div>
  );
}

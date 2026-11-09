import type { Metadata } from "next";
import Link from "next/link";
import { CtaBand } from "@/components/CtaBand";
import { PageHero } from "@/components/PageHero";
import { Reveal } from "@/components/Reveal";
import { Stagger } from "@/components/Stagger";
import { site } from "@/content/site";

export const metadata: Metadata = {
  title: "About Us",
  description: `Learn how ${site.name} delivers AI, software, and IoT systems for UK employers.`,
};

const values = [
  {
    n: "01",
    title: "Outcomes over theatre",
    copy: "Demos are cheap. Production systems that survive Monday morning are the point.",
  },
  {
    n: "02",
    title: "Architecture you can hire against",
    copy: "We leave codebases your next engineer can extend — not a private dialect.",
  },
  {
    n: "03",
    title: "Security by default",
    copy: "Least privilege, audit trails, and clear IP assignment before the interesting work starts.",
  },
  {
    n: "04",
    title: "Handover that respects your team",
    copy: "Docs, runbooks, and walkthroughs so ownership lands cleanly inside your organisation.",
  },
];

const pillars = [
  { label: "Base", value: "Greater Manchester" },
  { label: "Reach", value: "UK + remote" },
  { label: "Focus", value: "Production delivery" },
  { label: "Stack", value: "AI · Apps · IoT" },
];

export default function AboutPage() {
  return (
    <div className="bg-ink">
      <PageHero
        eyebrow="About Us"
        title="A delivery studio for employers who need technology that holds up."
        description="Even Better Services turns ambitious digital briefs into working systems — with clear ownership, sober timelines, and craft."
      >
        <Link
          href="/contact"
          className="inline-flex rounded-full bg-green px-6 py-3 text-sm font-semibold text-white transition hover:bg-green-bright"
        >
          Work with us
        </Link>
      </PageHero>

      <section className="border-y border-white/10 bg-ink-elevated text-white">
        <Stagger className="mx-auto grid max-w-6xl gap-8 px-5 py-12 sm:grid-cols-2 sm:px-8 lg:grid-cols-4">
          {pillars.map((item) => (
            <div key={item.label}>
              <p className="font-[family-name:var(--font-mono)] text-xs font-semibold uppercase tracking-[0.2em] text-white/45">
                {item.label}
              </p>
              <p className="mt-2 font-[family-name:var(--font-display)] text-xl font-bold">
                {item.value}
              </p>
            </div>
          ))}
        </Stagger>
      </section>

      <section className="mx-auto max-w-6xl px-5 py-20 sm:px-8 sm:py-28">
        <div className="grid gap-14 lg:grid-cols-[1.15fr_0.85fr] lg:gap-16">
          <Reveal>
            <p className="font-[family-name:var(--font-mono)] text-xs font-semibold uppercase tracking-[0.2em] text-green-bright">
              Who we are
            </p>
            <p className="prose-pull mt-5 text-3xl text-white sm:text-4xl">
              We partner with employers who have outgrown experiments.
            </p>
            <div className="mt-8 space-y-5 text-base leading-relaxed text-muted sm:text-lg">
              <p>
                Whether you need AI automation across operations, a vision system on the
                factory floor, a Shopify rebuild, or firmware for a connected product, we
                bring the same standard: ship something people can rely on.
              </p>
              <p>
                Based in Greater Manchester, we work across the UK and with remote teams
                internationally. Our sister brand, Positive Futures Training, focuses on
                CPD and e-learning — we focus on the technology stack that powers modern
                organisations.
              </p>
              <p>
                You get a single accountable partner across AI, software, IoT, and
                embedded — not a relay race of agencies.
              </p>
            </div>
          </Reveal>
          <Reveal delay={0.1}>
            <div className="relative overflow-hidden rounded-2xl border border-white/10 bg-panel p-8 sm:p-10">
              <div
                aria-hidden
                className="absolute -right-10 -top-10 h-40 w-40 rounded-full opacity-40"
                style={{
                  background:
                    "radial-gradient(circle, rgba(43,182,115,0.45), transparent 70%)",
                }}
              />
              <p className="font-[family-name:var(--font-mono)] text-xs font-semibold uppercase tracking-[0.2em] text-muted">
                Sister brand
              </p>
              <p className="mt-4 font-[family-name:var(--font-display)] text-2xl font-bold text-white">
                Positive Futures Training
              </p>
              <p className="mt-3 text-sm leading-relaxed text-muted">
                CPD and e-learning at evenbettertraining.co.uk — complementary to our
                technology delivery work.
              </p>
              <a
                href={site.sister.href}
                className="mt-6 inline-flex text-sm font-semibold text-green-bright hover:text-white"
              >
                Visit sister site →
              </a>
            </div>
          </Reveal>
        </div>
      </section>

      <section className="border-y border-white/10 bg-ink-elevated">
        <div className="mx-auto max-w-6xl px-5 py-20 sm:px-8 sm:py-28">
          <Reveal>
            <p className="font-[family-name:var(--font-mono)] text-xs font-semibold uppercase tracking-[0.2em] text-green-bright">
              What we value
            </p>
            <h2 className="mt-3 max-w-2xl font-[family-name:var(--font-display)] text-3xl font-bold tracking-tight text-white sm:text-5xl">
              Principles that shape every engagement.
            </h2>
          </Reveal>
          <Stagger className="mt-14 grid gap-4 md:grid-cols-2" stagger={0.1}>
            {values.map((item) => (
              <article
                key={item.n}
                className="rounded-2xl border border-white/10 bg-panel p-6 transition hover:border-green/40"
              >
                <p className="font-[family-name:var(--font-mono)] text-sm font-semibold tracking-[0.16em] text-green-bright">
                  {item.n}
                </p>
                <h3 className="mt-3 font-[family-name:var(--font-display)] text-2xl font-bold text-white">
                  {item.title}
                </h3>
                <p className="mt-3 text-base leading-relaxed text-muted">{item.copy}</p>
              </article>
            ))}
          </Stagger>
        </div>
      </section>

      <CtaBand
        title="Ready to talk?"
        description={`Email ${site.email} or send a structured enquiry via Contacts.`}
        primaryLabel="Contacts"
        secondaryHref="/services"
        secondaryLabel="Our Services"
      />
    </div>
  );
}

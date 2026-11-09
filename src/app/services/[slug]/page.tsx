import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { CtaBand } from "@/components/CtaBand";
import { PageHero } from "@/components/PageHero";
import { Reveal } from "@/components/Reveal";
import { Stagger } from "@/components/Stagger";
import { getService, serviceSlugs, services } from "@/content/services";
import { site } from "@/content/site";

export function generateStaticParams() {
  return serviceSlugs().map((slug) => ({ slug }));
}

export async function generateMetadata({
  params,
}: PageProps<"/services/[slug]">): Promise<Metadata> {
  const { slug } = await params;
  const service = getService(slug);
  if (!service) return { title: "Service" };
  return {
    title: service.name,
    description: service.short,
    alternates: { canonical: `${site.url}/services/${service.slug}` },
  };
}

const phases = [
  {
    n: "01",
    title: "Discovery",
    copy: "Frame users, constraints, success metrics, and the smallest shippable path.",
  },
  {
    n: "02",
    title: "Build",
    copy: "Architecture, implementation, and evaluation in visible increments.",
  },
  {
    n: "03",
    title: "Handover",
    copy: "Docs, monitoring, and a clear path for your team to operate and extend.",
  },
];

export default async function ServiceDetailPage({
  params,
}: PageProps<"/services/[slug]">) {
  const { slug } = await params;
  const service = getService(slug);
  if (!service) notFound();

  const related = services.filter((s) => s.slug !== service.slug).slice(0, 3);
  const index = services.findIndex((s) => s.slug === service.slug);

  return (
    <div className="atmosphere">
      <PageHero
        eyebrow="Our Services"
        title={service.name}
        description={service.short}
        accent={service.accent}
      >
        <div className="flex flex-wrap items-center gap-4">
          <Link
            href={`/contact?service=${encodeURIComponent(service.name)}`}
            className="inline-flex rounded-full bg-green px-6 py-3 text-sm font-semibold text-white transition hover:bg-green-bright"
          >
            Request this service
          </Link>
          <span className="font-[family-name:var(--font-mono)] text-xs tracking-[0.18em] text-white/55">
            SERVICE {String(index + 1).padStart(2, "0")} / 10
          </span>
        </div>
      </PageHero>

      <section className="mx-auto max-w-6xl px-5 py-16 sm:px-8 sm:py-24">
        <div className="grid gap-12 lg:grid-cols-[1.2fr_0.8fr] lg:gap-16">
          <Reveal>
            <p className="font-[family-name:var(--font-mono)] text-xs font-semibold uppercase tracking-[0.2em] text-green">
              Overview
            </p>
            <div className="mt-5 space-y-5 text-base leading-relaxed text-muted sm:text-lg">
              <p className="prose-pull text-2xl text-navy sm:text-3xl">{service.summary}</p>
              <p>
                Engagements typically include discovery, architecture, implementation,
                evaluation, and a structured handover so your team can operate and extend
                the system with confidence.
              </p>
              <p>
                <span className="font-semibold text-navy">Ideal for:</span> {service.idealFor}
              </p>
            </div>
          </Reveal>
          <Reveal delay={0.08}>
            <div className="relative overflow-hidden border border-line bg-white/80 p-7 sm:p-9">
              <div
                aria-hidden
                className="absolute left-0 top-0 h-full w-1"
                style={{ background: service.accent }}
              />
              <p className="font-[family-name:var(--font-mono)] text-xs font-semibold uppercase tracking-[0.16em] text-muted">
                Typical outcomes
              </p>
              <ul className="mt-5 space-y-4">
                {service.outcomes.map((item) => (
                  <li
                    key={item}
                    className="border-b border-line pb-4 text-sm leading-relaxed text-navy last:border-0 last:pb-0"
                  >
                    {item}
                  </li>
                ))}
              </ul>
            </div>
          </Reveal>
        </div>

        <div className="mt-24">
          <Reveal>
            <p className="font-[family-name:var(--font-mono)] text-xs font-semibold uppercase tracking-[0.2em] text-green">
              How we deliver
            </p>
            <h2 className="mt-3 font-[family-name:var(--font-display)] text-3xl font-bold text-navy sm:text-4xl">
              A clear path from brief to handover.
            </h2>
          </Reveal>
          <Stagger className="mt-10 grid gap-8 md:grid-cols-3" stagger={0.1}>
            {phases.map((phase) => (
              <article
                key={phase.n}
                className="border-t border-line pt-6"
                style={{ opacity: 0 }}
              >
                <p className="font-[family-name:var(--font-mono)] text-sm font-semibold text-green">
                  {phase.n}
                </p>
                <h3 className="mt-3 font-[family-name:var(--font-display)] text-xl font-bold text-navy">
                  {phase.title}
                </h3>
                <p className="mt-3 text-sm leading-relaxed text-muted">{phase.copy}</p>
              </article>
            ))}
          </Stagger>
        </div>

        <div className="mt-24">
          <Reveal>
            <h2 className="font-[family-name:var(--font-display)] text-2xl font-bold text-navy sm:text-3xl">
              Related services
            </h2>
          </Reveal>
          <Stagger className="mt-8 grid gap-6 md:grid-cols-3" stagger={0.08}>
            {related.map((item) => (
              <Link
                key={item.slug}
                href={`/services/${item.slug}`}
                className="hover-lift border border-transparent border-t-line bg-white/50 p-5 pt-6 transition hover:border-green/30 hover:bg-white"
                style={{ opacity: 0 }}
              >
                <span
                  className="mb-4 block h-1 w-10"
                  style={{ background: item.accent }}
                  aria-hidden
                />
                <h3 className="font-[family-name:var(--font-display)] text-lg font-bold text-navy">
                  {item.name}
                </h3>
                <p className="mt-2 text-sm leading-relaxed text-muted">{item.short}</p>
              </Link>
            ))}
          </Stagger>
        </div>
      </section>

      <CtaBand
        title={`Start a conversation about ${service.name}.`}
        description="Share timeline and constraints — we reply within one working day."
        primaryHref={`/contact?service=${encodeURIComponent(service.name)}`}
        primaryLabel="Request this service"
        secondaryHref="/services"
        secondaryLabel="All services"
      />
    </div>
  );
}

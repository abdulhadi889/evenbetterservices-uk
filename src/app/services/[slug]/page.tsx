import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { Button } from "@/components/Button";
import { CtaBand } from "@/components/CtaBand";
import { PageHero } from "@/components/PageHero";
import { Reveal } from "@/components/Reveal";
import { ServiceLogo } from "@/components/ServiceIcon";
import { ServiceNavLink } from "@/components/ServiceNavLink";
import { Stagger } from "@/components/Stagger";
import { VisualPanel } from "@/components/VisualPanel";
import {
  getService,
  isExternalService,
  serviceSlugs,
  services,
  TRAINING_SITE_URL,
} from "@/content/services";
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
  { n: "01", title: "Listen", copy: "Understand your goals and constraints." },
  { n: "02", title: "Guide", copy: "Clear options with practical next steps." },
  { n: "03", title: "Support", copy: "Stay with you through delivery." },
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
    <div className="bg-ink">
      <PageHero
        eyebrow="Our Services"
        title={service.name}
        description={service.short}
        accent={service.accent}
        compact
      >
        <div className="flex flex-wrap items-center gap-4">
          {isExternalService(service) ? (
            <Button href={TRAINING_SITE_URL} external>
              Visit Even Better Training ↗
            </Button>
          ) : (
            <Button href={`/contact?service=${encodeURIComponent(service.name)}`}>
              Request this service
            </Button>
          )}
          <span className="inline-flex items-center gap-2 font-[family-name:var(--font-mono)] text-xs tracking-[0.18em] text-muted">
            <ServiceLogo slug={service.slug} accent={service.accent} size="sm" />
            {String(index + 1).padStart(2, "0")} / 09
          </span>
        </div>
      </PageHero>

      <section className="mx-auto max-w-6xl px-5 py-14 sm:px-8 sm:py-20">
        <div className="grid gap-10 lg:grid-cols-[1.1fr_0.9fr] lg:gap-12">
          <Reveal>
            <p className="font-[family-name:var(--font-mono)] text-[11px] font-medium uppercase tracking-[0.2em] text-metal">
              Overview
            </p>
            <p className="mt-4 text-lg font-light leading-relaxed text-ink-text/90 sm:text-xl">
              {service.summary}
            </p>
            <p className="mt-5 text-sm text-muted">
              <span className="font-medium text-ink-text">Ideal for:</span>{" "}
              {service.idealFor}
            </p>
          </Reveal>
          <Reveal delay={0.08}>
            <div className="relative overflow-hidden rounded-2xl border border-white/[0.07] bg-panel p-6 sm:p-7">
              <div
                aria-hidden
                className="absolute left-0 top-0 h-full w-1"
                style={{ background: service.accent }}
              />
              <p className="font-[family-name:var(--font-mono)] text-[11px] font-medium uppercase tracking-[0.16em] text-muted">
                Outcomes
              </p>
              <ul className="mt-4 space-y-3">
                {service.outcomes.map((item) => (
                  <li
                    key={item}
                    className="border-b border-white/[0.06] pb-3 text-sm font-light text-ink-text/85 last:border-0 last:pb-0"
                  >
                    {item}
                  </li>
                ))}
              </ul>
              <div className="mt-6 flex flex-wrap gap-3">
                {isExternalService(service) ? (
                  <Button href={TRAINING_SITE_URL} external variant="primary">
                    Open evenbettertraining.co.uk ↗
                  </Button>
                ) : (
                  <Button
                    href={`/contact?service=${encodeURIComponent(service.name)}`}
                    variant="primary"
                  >
                    Enquire
                  </Button>
                )}
                <Button href="/services" variant="ghost">
                  All services →
                </Button>
              </div>
            </div>
          </Reveal>
        </div>

        <div className="mt-16 grid gap-6 lg:grid-cols-[0.85fr_1.15fr] lg:items-stretch">
          <VisualPanel
            label="Delivery"
            title="Brief to handover."
            className="min-h-[220px]"
          />
          <div>
            <Reveal>
              <p className="font-[family-name:var(--font-mono)] text-[11px] font-medium uppercase tracking-[0.2em] text-metal">
                Process
              </p>
              <h2 className="mt-3 font-[family-name:var(--font-display)] text-3xl tracking-tight text-ink-text">
                How we deliver.
              </h2>
            </Reveal>
            <Stagger className="mt-6 grid gap-3 sm:grid-cols-3" stagger={0.08}>
              {phases.map((phase) => (
                <article
                  key={phase.n}
                  className="rounded-2xl border border-white/[0.06] bg-panel p-5 transition hover:border-green/30"
                >
                  <p className="font-[family-name:var(--font-mono)] text-sm font-medium text-metal">
                    {phase.n}
                  </p>
                  <h3 className="mt-2 font-[family-name:var(--font-display)] text-xl text-ink-text">
                    {phase.title}
                  </h3>
                  <p className="mt-1 text-sm font-light text-muted">{phase.copy}</p>
                </article>
              ))}
            </Stagger>
          </div>
        </div>

        <div className="mt-16">
          <Reveal>
            <h2 className="font-[family-name:var(--font-display)] text-2xl tracking-tight text-ink-text sm:text-3xl">
              Related
            </h2>
          </Reveal>
          <div className="mt-6 grid gap-3 sm:grid-cols-3">
            {related.map((item) => (
              <ServiceNavLink
                key={item.slug}
                service={item}
                className="group flex items-center gap-3 rounded-2xl border border-white/[0.06] bg-panel p-4 transition hover:border-green/30"
              >
                <ServiceLogo slug={item.slug} accent={item.accent} size="sm" />
                <span>
                  <span className="block font-[family-name:var(--font-display)] text-lg text-ink-text group-hover:text-green-bright">
                    {item.name}
                  </span>
                  <span className="mt-0.5 block line-clamp-1 text-xs font-light text-muted">
                    {isExternalService(item)
                      ? "Opens evenbettertraining.co.uk"
                      : item.short}
                  </span>
                </span>
              </ServiceNavLink>
            ))}
          </div>
        </div>
      </section>

      <CtaBand
        title={
          isExternalService(service)
            ? "Continue on Even Better Training."
            : `Discuss ${service.name}.`
        }
        description={
          isExternalService(service)
            ? "Training courses live at evenbettertraining.co.uk."
            : "Reply within one working day."
        }
        primaryHref={
          isExternalService(service)
            ? TRAINING_SITE_URL
            : `/contact?service=${encodeURIComponent(service.name)}`
        }
        primaryLabel={isExternalService(service) ? "Visit training site ↗" : "Request"}
        secondaryHref="/services"
        secondaryLabel="Catalogue"
      />
    </div>
  );
}

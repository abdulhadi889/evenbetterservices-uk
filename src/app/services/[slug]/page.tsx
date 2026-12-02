import type { Metadata } from "next";
import Image from "next/image";
import { notFound } from "next/navigation";
import type { CSSProperties } from "react";
import { Button } from "@/components/Button";
import { CtaBand } from "@/components/CtaBand";
import { FadeIn } from "@/components/FadeIn";
import { PageHero } from "@/components/PageHero";
import { ServiceLogo } from "@/components/ServiceIcon";
import { ServiceNavLink } from "@/components/ServiceNavLink";
import { serviceImage } from "@/components/ServiceVisual";
import {
  getService,
  getServiceHref,
  isExternalService,
  serviceShortName,
  serviceSlugs,
  services,
} from "@/content/services";
import { site } from "@/content/site";

export function generateStaticParams() {
  return serviceSlugs().map((slug) => ({ slug }));
}

export async function generateMetadata({ params }: PageProps<"/services/[slug]">): Promise<Metadata> {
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

export default async function ServiceDetailPage({ params }: PageProps<"/services/[slug]">) {
  const { slug } = await params;
  const service = getService(slug);
  if (!service) notFound();

  const related = services.filter((s) => s.slug !== service.slug).slice(0, 3);
  const external = isExternalService(service);
  const externalHref = getServiceHref(service);
  const externalLabel = service.externalLabel ?? "Open external site";
  const enquireHref = `/contact?service=${encodeURIComponent(service.name)}`;
  const accentStyle = { "--accent": service.accent } as CSSProperties;

  return (
    <>
      <PageHero
        eyebrow={service.category === "software" ? "AI & software" : "Business"}
        title={service.name}
        description={service.short}
        compact
      >
        <div className="flex flex-wrap items-center gap-4">
          {external ? (
            <Button href={externalHref} external>
              {externalLabel} ↗
            </Button>
          ) : (
            <Button href={enquireHref}>Request this service</Button>
          )}
          {service.statusLabel ? (
            <span className="chip" style={accentStyle}>
              {service.statusLabel}
            </span>
          ) : null}
        </div>
        {service.notice ? <p className="notice mt-6 max-w-2xl">{service.notice}</p> : null}
      </PageHero>

      <section className="section">
        <div className="shell">
          <div className="grid gap-8 lg:grid-cols-[1.1fr_0.9fr] lg:gap-12">
            <FadeIn>
              <div className="relative h-56 overflow-hidden rounded-[1.4rem] border border-line sm:h-72">
                <Image
                  src={serviceImage(service.slug)}
                  alt=""
                  fill
                  priority
                  sizes="(max-width: 1024px) 100vw, 55vw"
                  className="object-cover"
                />
                <div className="service-visual-veil" style={accentStyle} />
                <div className="absolute bottom-5 left-5">
                  <ServiceLogo slug={service.slug} accent={service.accent} size="lg" />
                </div>
              </div>
              <p className="eyebrow mt-10">Overview</p>
              <p className="mt-4 text-lg leading-relaxed text-soft sm:text-xl">{service.summary}</p>
              <p className="mt-5 text-sm text-muted">
                <span className="font-semibold text-white">Ideal for:</span> {service.idealFor}
              </p>
            </FadeIn>

            <FadeIn delay={0.08}>
              <div className="card p-6 sm:p-8 lg:sticky lg:top-28" style={accentStyle}>
                <span
                  aria-hidden
                  className="absolute inset-x-8 top-0 h-px"
                  style={{ background: `linear-gradient(90deg, transparent, ${service.accent}, transparent)` }}
                />
                <p className="text-xs font-bold uppercase tracking-[0.16em]" style={{ color: service.accent }}>
                  Outcomes
                </p>
                <ul className="mt-5 space-y-3">
                  {service.outcomes.map((item) => (
                    <li key={item} className="flex gap-3 text-sm leading-relaxed text-soft">
                      <span
                        className="mt-[0.45rem] h-1.5 w-1.5 shrink-0 rounded-full"
                        style={{ background: service.accent, boxShadow: `0 0 10px ${service.accent}` }}
                        aria-hidden
                      />
                      {item}
                    </li>
                  ))}
                </ul>
                <div className="mt-7 flex flex-wrap items-center gap-4">
                  {external ? (
                    <Button href={externalHref} external>
                      {externalLabel} ↗
                    </Button>
                  ) : (
                    <Button href={enquireHref}>Enquire</Button>
                  )}
                  <Button href="/services" variant="ghost">
                    All businesses <span className="arrow">→</span>
                  </Button>
                </div>
              </div>
            </FadeIn>
          </div>

          <div className="mt-20">
            <FadeIn>
              <p className="eyebrow">Process</p>
              <h2 className="display mt-4 text-3xl sm:text-4xl">How we deliver.</h2>
            </FadeIn>
            <div className="mt-8 grid gap-4 sm:grid-cols-3">
              {phases.map((phase) => (
                <article key={phase.n} className="card card-hover p-6" style={accentStyle}>
                  <p className="text-3xl font-extrabold" style={{ color: service.accent }}>
                    {phase.n}
                  </p>
                  <h3 className="mt-3 text-lg font-extrabold text-white">{phase.title}</h3>
                  <p className="mt-2 text-sm leading-relaxed text-muted">{phase.copy}</p>
                </article>
              ))}
            </div>
          </div>

          {related.length ? (
            <div className="mt-20">
              <h2 className="display text-2xl sm:text-3xl">Other businesses</h2>
              <div className="mt-6 grid gap-3 sm:grid-cols-3">
                {related.map((item) => (
                  <ServiceNavLink
                    key={item.slug}
                    service={item}
                    className="card card-hover flex items-center gap-4 p-4"
                    style={{ "--accent": item.accent } as CSSProperties}
                  >
                    <ServiceLogo slug={item.slug} accent={item.accent} />
                    <span className="min-w-0">
                      <span className="block font-extrabold text-white">{serviceShortName(item)}</span>
                      <span className="mt-0.5 line-clamp-1 block text-xs text-muted">
                        {isExternalService(item) ? item.externalLabel ?? "Opens external site" : item.short}
                      </span>
                    </span>
                  </ServiceNavLink>
                ))}
              </div>
            </div>
          ) : null}
        </div>
      </section>

      <CtaBand
        title={external ? "Continue on Even Better Training." : `Discuss ${service.name}.`}
        description={
          external ? "Training courses live at evenbettertraining.co.uk." : "We reply within one working day."
        }
        primaryHref={external ? externalHref : enquireHref}
        primaryLabel={external ? "Visit training site" : "Request this service"}
        secondaryHref="/services"
        secondaryLabel="All businesses"
      />
    </>
  );
}

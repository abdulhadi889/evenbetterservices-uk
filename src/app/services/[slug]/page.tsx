import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { Button } from "@/components/Button";
import { CtaBand } from "@/components/CtaBand";
import { PageHero } from "@/components/PageHero";
import { ServiceLogo } from "@/components/ServiceIcon";
import { ServiceNavLink } from "@/components/ServiceNavLink";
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
  { n: "01", title: "Listen", copy: "We learn the outcome, the constraints, and who else is involved." },
  { n: "02", title: "Quote", copy: "You receive a written scope, timeline and fee before any paid work." },
  { n: "03", title: "Deliver", copy: "We stay with the work and keep the next step obvious." },
];

export default async function ServiceDetailPage({
  params,
}: PageProps<"/services/[slug]">) {
  const { slug } = await params;
  const service = getService(slug);
  if (!service) notFound();

  const related = services.filter((item) => item.slug !== service.slug).slice(0, 3);
  const index = services.findIndex((item) => item.slug === service.slug);
  const external = isExternalService(service);

  return (
    <>
      <PageHero eyebrow="Service" title={service.name} description={service.short} accent={service.accent}>
        <div className="flex flex-wrap items-center gap-4">
          {external ? (
            <Button href={TRAINING_SITE_URL} external>
              Visit Even Better Training
            </Button>
          ) : (
            <Button href={`/contact?service=${encodeURIComponent(service.name)}`}>Request this service</Button>
          )}
          <Button href="/pricing" variant="ghost">
            How fees work
          </Button>
          <span className="inline-flex items-center gap-2 text-sm font-semibold text-muted">
            <ServiceLogo slug={service.slug} accent={service.accent} size="sm" />
            {String(index + 1).padStart(2, "0")} / 09
          </span>
        </div>
      </PageHero>

      <section className="shell grid gap-10 py-14 lg:grid-cols-[1.15fr_0.85fr] lg:py-16">
        <div>
          <p className="eyebrow">Overview</p>
          <p className="mt-4 text-lg leading-relaxed text-ink sm:text-xl">{service.summary}</p>
          <p className="mt-5 text-sm text-muted">
            <span className="font-bold text-navy">Ideal for:</span> {service.idealFor}
          </p>
        </div>
        <aside className="panel relative overflow-hidden p-6 sm:p-7">
          <span aria-hidden className="absolute inset-y-0 left-0 w-1.5" style={{ background: service.accent }} />
          <p className="text-xs font-bold uppercase tracking-[0.16em] text-muted">What you can expect</p>
          <ul className="mt-4 space-y-3">
            {service.outcomes.map((item) => (
              <li key={item} className="border-b border-line pb-3 text-sm text-ink last:border-0 last:pb-0">
                {item}
              </li>
            ))}
          </ul>
          <div className="mt-6 flex flex-wrap gap-3">
            {external ? (
              <Button href={TRAINING_SITE_URL} external>
                Open training site
              </Button>
            ) : (
              <Button href={`/contact?service=${encodeURIComponent(service.name)}`}>Enquire</Button>
            )}
            <Button href="/services" variant="ghost">
              All services
            </Button>
          </div>
        </aside>
      </section>

      <section className="border-y border-line bg-white/60">
        <div className="shell py-14">
          <p className="eyebrow">Process</p>
          <h2 className="display mt-3 text-4xl text-navy">How an engagement runs.</h2>
          <ol className="mt-8 grid gap-4 sm:grid-cols-3">
            {phases.map((phase) => (
              <li key={phase.n} className="rounded-3xl border border-line bg-white p-5">
                <p className="text-sm font-bold" style={{ color: service.accent }}>
                  {phase.n}
                </p>
                <h3 className="display mt-2 text-2xl text-navy">{phase.title}</h3>
                <p className="mt-2 text-sm text-muted">{phase.copy}</p>
              </li>
            ))}
          </ol>
        </div>
      </section>

      <section className="shell py-14">
        <h2 className="display text-3xl text-navy">Related services</h2>
        <div className="mt-6 grid gap-3 sm:grid-cols-3">
          {related.map((item) => (
            <ServiceNavLink
              key={item.slug}
              service={item}
              className="flex items-center gap-3 rounded-3xl border border-line bg-white p-4 transition hover:border-teal"
            >
              <ServiceLogo slug={item.slug} accent={item.accent} size="sm" />
              <span>
                <span className="block font-bold text-navy">{item.name}</span>
                <span className="mt-0.5 block line-clamp-2 text-xs text-muted">
                  {isExternalService(item) ? "Opens evenbettertraining.co.uk" : item.short}
                </span>
              </span>
            </ServiceNavLink>
          ))}
        </div>
      </section>

      <CtaBand
        title={external ? "Continue on Even Better Training." : `Discuss ${service.name}.`}
        description={
          external
            ? "Course details and course fees are published on evenbettertraining.co.uk."
            : "We reply within one working day with a clear next step."
        }
        primaryHref={external ? TRAINING_SITE_URL : `/contact?service=${encodeURIComponent(service.name)}`}
        primaryLabel={external ? "Visit training site" : "Request a quote"}
        secondaryHref="/services"
        secondaryLabel="All services"
      />
    </>
  );
}

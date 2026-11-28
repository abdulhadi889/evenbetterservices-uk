import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { Button } from "@/components/Button";
import { CtaBand } from "@/components/CtaBand";
import { PageHero } from "@/components/PageHero";
import { ServiceLogo } from "@/components/ServiceIcon";
import { ServiceNavLink } from "@/components/ServiceNavLink";
import {
  getService,
  getServiceHref,
  isExternalService,
  serviceSlugs,
  services,
  TRAINING_SITE_URL,
  utilitiesRecommendation,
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

  const related = services.filter((s) => s.slug !== service.slug).slice(0, 3);
  const isUtilities = service.slug === "utilities";
  const externalHref = getServiceHref(service);
  const externalLabel =
    service.externalLabel ??
    (service.slug === "training" ? "Visit Even Better Training ↗" : "Open external site ↗");

  return (
    <div className="bg-ink">
      <PageHero
        eyebrow={isUtilities ? "Recommendation" : "Our Services"}
        title={service.name}
        description={service.short}
        accent={service.accent}
        compact
      >
        <div className="flex flex-wrap items-center gap-4">
          {isExternalService(service) ? (
            <Button href={externalHref} external>
              {externalLabel}
            </Button>
          ) : (
            <Button href={`/contact?service=${encodeURIComponent(service.name)}`}>
              {service.slug === "care-homes" ? "Make an enquiry" : "Request this service"}
            </Button>
          )}
          <Button href="/pricing" variant="ghost">
            How fees work
          </Button>
          <span className="inline-flex items-center gap-2 text-sm font-semibold text-muted">
            <ServiceLogo slug={service.slug} accent={service.accent} size="sm" />
            {isUtilities ? "Recommended partner" : service.category === "software" ? "Digital" : "Support"}
          </span>
        </div>
        {service.statusLabel ? (
          <p className="mt-5 inline-flex rounded-full border border-white/20 bg-white/10 px-3 py-1.5 text-xs font-semibold uppercase tracking-[0.14em] text-white/85">
            {service.statusLabel}
          </p>
        ) : null}
        {service.notice ? (
          <p className="mt-5 max-w-2xl rounded-xl border border-[#ffb070]/35 bg-[#ff7a18]/12 px-4 py-3 text-sm leading-relaxed text-[#ffd7a8]">
            {service.notice}
          </p>
        ) : null}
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
            <div className="relative overflow-hidden rounded-2xl border border-line bg-panel p-6 sm:p-7">
              <div
                aria-hidden
                className="absolute left-0 top-0 h-full w-1"
                style={{ background: service.accent }}
              />
              <p className="font-[family-name:var(--font-mono)] text-[11px] font-medium uppercase tracking-[0.16em] text-muted">
                {isUtilities ? "What you can look at" : "Outcomes"}
              </p>
              <ul className="mt-4 space-y-3">
                {(isUtilities ? utilitiesRecommendation.highlights : service.outcomes).map((item) => (
                  <li
                    key={item}
                    className="border-b border-line pb-3 text-sm font-light text-ink-text/85 last:border-0 last:pb-0"
                  >
                    {item}
                  </li>
                ))}
              </ul>
              <div className="mt-6 flex flex-wrap gap-3">
                {isExternalService(service) ? (
                  <Button href={externalHref} external variant="primary">
                    {externalLabel}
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

        {isUtilities ? (
          <>
            <div className="mt-16 rounded-2xl border border-[#7dd3fc]/25 bg-[#7dd3fc]/5 p-6 sm:p-8">
              <p className="text-xs font-semibold uppercase tracking-[0.16em] text-[#7dd3fc]">Important</p>
              <p className="mt-3 max-w-3xl text-sm leading-relaxed text-[#d5dbd8] sm:text-base">
                {utilitiesRecommendation.disclaimer}
              </p>
            </div>

            <div className="mt-16">
              <Reveal>
                <p className="font-[family-name:var(--font-mono)] text-[11px] font-medium uppercase tracking-[0.2em] text-metal">
                  UW packages
                </p>
                <h2 className="mt-3 font-[family-name:var(--font-display)] text-3xl tracking-tight text-ink-text">
                  Services advertised by UW
                </h2>
                <p className="mt-3 max-w-2xl text-sm leading-relaxed text-muted">
                  Through the recommended UW Partner page you can explore the packages UW currently advertises. Availability, pricing and eligibility are set by UW.
                </p>
              </Reveal>
              <div className="mt-8 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
                {utilitiesRecommendation.packages.map((item) => (
                  <article
                    key={item.name}
                    className="rounded-2xl border border-line bg-panel p-5 transition hover:border-[#7dd3fc]/35"
                  >
                    <h3 className="font-[family-name:var(--font-display)] text-xl text-ink-text">{item.name}</h3>
                    <p className="mt-2 text-sm font-light leading-relaxed text-muted">{item.detail}</p>
                  </article>
                ))}
              </div>
            </div>

            <div className="mt-16 grid gap-6 lg:grid-cols-[0.85fr_1.15fr] lg:items-stretch">
              <VisualPanel
                label="UW Partner"
                title="Quote with Sajjad Ali."
                className="min-h-[220px]"
              />
              <div>
                <Reveal>
                  <p className="font-[family-name:var(--font-mono)] text-[11px] font-medium uppercase tracking-[0.2em] text-metal">
                    How a quote works
                  </p>
                  <h2 className="mt-3 font-[family-name:var(--font-display)] text-3xl tracking-tight text-ink-text">
                    Stress-free switching with UW
                  </h2>
                </Reveal>
                <Stagger className="mt-6 grid gap-3 sm:grid-cols-3" stagger={0.08}>
                  {utilitiesRecommendation.steps.map((step, index) => (
                    <article
                      key={step.title}
                      className="rounded-2xl border border-line bg-panel p-5 transition hover:border-green/30"
                    >
                      <p className="font-[family-name:var(--font-mono)] text-sm font-medium text-metal">
                        {String(index + 1).padStart(2, "0")}
                      </p>
                      <h3 className="mt-2 font-[family-name:var(--font-display)] text-xl text-ink-text">
                        {step.title}
                      </h3>
                      <p className="mt-1 text-sm font-light text-muted">{step.copy}</p>
                    </article>
                  ))}
                </Stagger>
                <div className="mt-6 flex flex-wrap gap-3">
                  <Button href={utilitiesRecommendation.signupUrl} external>
                    Get a no-obligation UW quote
                  </Button>
                  <Button href={`mailto:${site.email}?subject=UW%20Partner%20enquiry`} variant="secondary">
                    Email about becoming a Partner
                  </Button>
                </div>
              </div>
            </div>

            <div className="mt-16 rounded-2xl border border-line bg-panel p-6 sm:p-8">
              <p className="text-xs font-semibold uppercase tracking-[0.16em] text-[#e4d2b0]">
                Become a UW Partner
              </p>
              <h2 className="display mt-3 text-2xl text-ink-text sm:text-3xl">
                Interested in marketing utilities yourself?
              </h2>
              <p className="mt-4 max-w-3xl text-sm leading-relaxed text-muted sm:text-base">
                {utilitiesRecommendation.partnerOpportunity}
              </p>
              <a
                href={`mailto:${site.email}?subject=UW%20Partner%20opportunity`}
                className="mt-5 inline-flex text-base font-semibold text-white underline decoration-white/30 underline-offset-4 hover:decoration-white"
              >
                {site.email}
              </a>
            </div>
          </>
        ) : (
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
                    className="rounded-2xl border border-line bg-panel p-5 transition hover:border-green/30"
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
        )}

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
                className="group flex items-center gap-3 rounded-2xl border border-line bg-panel p-4 transition hover:border-green/30"
              >
                <ServiceLogo slug={item.slug} accent={item.accent} size="sm" />
                <span>
                  <span className="block font-[family-name:var(--font-display)] text-lg text-ink-text group-hover:text-green-bright">
                    {item.name}
                  </span>
                  <span className="mt-0.5 block line-clamp-1 text-xs font-light text-muted">
                    {item.externalLabel ??
                      (isExternalService(item) ? "Opens external site" : item.short)}
                  </span>
                </span>
              </ServiceNavLink>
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
        title={
          isUtilities
            ? "Ready for a no-obligation UW quote?"
            : isExternalService(service)
              ? "Continue on Even Better Training."
              : `Discuss ${service.name}.`
        }
        description={
          isUtilities
            ? "Quotes and contracts are with UW. Use the Partner link below, or email us if you want to explore becoming a Partner."
            : isExternalService(service)
              ? "Training courses live at evenbettertraining.co.uk."
              : "Reply within one working day."
        }
        primaryHref={
          isUtilities
            ? utilitiesRecommendation.signupUrl
            : isExternalService(service)
              ? TRAINING_SITE_URL
              : `/contact?service=${encodeURIComponent(service.name)}`
        }
        primaryLabel={
          isUtilities
            ? "Get a UW quote ↗"
            : isExternalService(service)
              ? "Visit training site ↗"
              : "Request"
        }
        secondaryHref={isUtilities ? `mailto:${site.email}?subject=UW%20Partner%20enquiry` : "/services"}
        secondaryLabel={isUtilities ? "Email about Partnering" : "Catalogue"}
      />
    </>
  );
}

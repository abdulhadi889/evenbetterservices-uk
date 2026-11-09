import type { Metadata } from "next";
import Link from "next/link";
import { CtaBand } from "@/components/CtaBand";
import { PageHero } from "@/components/PageHero";
import { Reveal } from "@/components/Reveal";
import { services } from "@/content/services";
import { site } from "@/content/site";

export const metadata: Metadata = {
  title: "Our Services",
  description: `Explore ${site.name}'s ten technology services for employers — AI, vision, apps, IoT, Shopify, agents, edge, and firmware.`,
};

export default function ServicesPage() {
  return (
    <div className="atmosphere">
      <PageHero
        eyebrow="Our Services"
        title="Capabilities built for production, not pitch decks."
        description="Ten focused offers spanning AI, software, commerce, IoT, and embedded. Pick one, or combine them into a programme."
      >
        <div className="flex flex-wrap gap-3">
          <Link
            href="/contact"
            className="rounded-full bg-green px-6 py-3 text-sm font-semibold text-white transition hover:bg-green-bright"
          >
            Request a scope
          </Link>
          <span className="self-center font-[family-name:var(--font-mono)] text-xs tracking-[0.16em] text-white/55">
            10 SERVICES
          </span>
        </div>
      </PageHero>

      <section className="mx-auto max-w-6xl px-5 py-16 sm:px-8 sm:py-24">
        <div className="space-y-0">
          {services.map((service, index) => (
            <Reveal key={service.slug} delay={(index % 4) * 0.04} y={40}>
              <article
                id={service.slug}
                className="group relative grid gap-6 border-t border-line py-12 md:grid-cols-[0.18fr_1.05fr_0.9fr] md:gap-12"
              >
                <div
                  aria-hidden
                  className="absolute inset-x-0 top-0 h-px origin-left scale-x-0 bg-green transition-transform duration-500 group-hover:scale-x-100"
                />
                <p
                  className="service-index font-[family-name:var(--font-mono)] text-4xl font-semibold tracking-tight sm:text-5xl"
                  style={{ color: service.accent }}
                >
                  {String(index + 1).padStart(2, "0")}
                </p>
                <div>
                  <h2 className="font-[family-name:var(--font-display)] text-2xl font-bold tracking-tight text-navy transition group-hover:text-green sm:text-4xl">
                    <Link href={`/services/${service.slug}`}>{service.name}</Link>
                  </h2>
                  <p className="mt-4 max-w-xl text-base leading-relaxed text-muted sm:text-lg">
                    {service.summary}
                  </p>
                  <p className="mt-5 text-sm text-navy/80">
                    <span className="font-[family-name:var(--font-mono)] text-xs font-semibold uppercase tracking-[0.14em] text-muted">
                      Ideal for
                    </span>
                    <br />
                    <span className="mt-1 inline-block font-medium">{service.idealFor}</span>
                  </p>
                </div>
                <div className="md:pt-1">
                  <p className="font-[family-name:var(--font-mono)] text-xs font-semibold uppercase tracking-[0.16em] text-muted">
                    Typical outcomes
                  </p>
                  <ul className="mt-4 space-y-3 text-sm leading-relaxed text-muted">
                    {service.outcomes.map((item) => (
                      <li
                        key={item}
                        className="border-l-2 pl-3 transition group-hover:border-green"
                        style={{ borderColor: `${service.accent}66` }}
                      >
                        {item}
                      </li>
                    ))}
                  </ul>
                  <div className="mt-7 flex flex-wrap gap-4">
                    <Link
                      href={`/services/${service.slug}`}
                      className="text-sm font-semibold text-navy underline decoration-green/40 underline-offset-4 hover:decoration-green"
                    >
                      View detail
                    </Link>
                    <Link
                      href={`/contact?service=${encodeURIComponent(service.name)}`}
                      className="text-sm font-semibold text-green hover:text-navy"
                    >
                      Request this service →
                    </Link>
                  </div>
                </div>
              </article>
            </Reveal>
          ))}
        </div>
      </section>

      <CtaBand
        title="Not sure which service fits?"
        description="Tell us the outcome. We will map the right mix of capabilities."
        primaryLabel="Talk to us"
        secondaryHref="/faqs"
        secondaryLabel="Read FAQs"
      />
    </div>
  );
}

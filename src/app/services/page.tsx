import type { Metadata } from "next";
import Link from "next/link";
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
      />

      <section className="mx-auto max-w-6xl px-5 py-16 sm:px-8 sm:py-24">
        <div className="space-y-0">
          {services.map((service, index) => (
            <Reveal key={service.slug} delay={(index % 3) * 0.04}>
              <article
                id={service.slug}
                className="grid gap-6 border-t border-line py-10 md:grid-cols-[0.2fr_1fr_0.9fr] md:gap-10"
              >
                <p className="service-index font-[family-name:var(--font-display)] text-3xl font-bold text-green">
                  {String(index + 1).padStart(2, "0")}
                </p>
                <div>
                  <h2 className="font-[family-name:var(--font-display)] text-2xl font-bold text-navy sm:text-3xl">
                    <Link href={`/services/${service.slug}`} className="hover:text-green">
                      {service.name}
                    </Link>
                  </h2>
                  <p className="mt-3 text-base leading-relaxed text-muted">{service.summary}</p>
                  <p className="mt-4 text-sm text-navy/80">
                    <span className="font-semibold">Ideal for:</span> {service.idealFor}
                  </p>
                </div>
                <div>
                  <p className="text-xs font-semibold uppercase tracking-[0.16em] text-muted">
                    Typical outcomes
                  </p>
                  <ul className="mt-3 space-y-2 text-sm text-muted">
                    {service.outcomes.map((item) => (
                      <li key={item} className="border-l-2 border-green/40 pl-3">
                        {item}
                      </li>
                    ))}
                  </ul>
                  <Link
                    href={`/contact?service=${encodeURIComponent(service.name)}`}
                    className="mt-6 inline-flex text-sm font-semibold text-navy underline decoration-green/40 underline-offset-4 hover:decoration-green"
                  >
                    Request this service
                  </Link>
                </div>
              </article>
            </Reveal>
          ))}
        </div>
      </section>
    </div>
  );
}

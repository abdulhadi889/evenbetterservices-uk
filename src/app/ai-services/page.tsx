import type { CSSProperties } from "react";
import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { CtaBand } from "@/components/CtaBand";
import { FadeIn } from "@/components/FadeIn";
import { PageHero } from "@/components/PageHero";
import { PRICE_EXCLUDES_VAT, rotatingOffers } from "@/content/offers";
import { STUDIO_URL, studioDigitalProducts } from "@/content/studio";
import { site } from "@/content/site";

export const metadata: Metadata = {
  title: "AI Services",
  description: `AI voice agents, chatbots, WhatsApp agents, automation, websites and apps from Even Better Services — from £99. ${PRICE_EXCLUDES_VAT} Contact ${site.email}.`,
  alternates: { canonical: `${site.url}/ai-services` },
};

export default function AiServicesPage() {
  return (
    <div className="bg-transparent">
      <PageHero
        eyebrow="Even Better Services"
        title="AI & digital services"
        description="Voice agents, chatbots, WhatsApp assistants, automation, websites and apps — starting from £99. Enquire for a clear quote shaped to your business."
        compact
      >
        <div className="flex flex-wrap items-center gap-3">
          <Link href="/contact" className="btn btn-primary">
            Enquire now
          </Link>
          <a
            href={`${STUDIO_URL}/services`}
            target="_blank"
            rel="noopener noreferrer"
            className="btn btn-outline"
          >
            Open studio ↗
          </a>
        </div>
        <p className="mt-4 text-xs text-muted">{PRICE_EXCLUDES_VAT}</p>
      </PageHero>

      <section className="border-b border-line">
        <div className="mx-auto max-w-6xl px-5 py-10 sm:px-8">
          <p className="eyebrow">Start from £99</p>
          <div className="mt-4 grid gap-3 sm:grid-cols-2 lg:grid-cols-3">
            {rotatingOffers.map((offer) => (
              <Link
                key={offer.id}
                href={offer.href}
                className="offer-card"
              >
                <div className="flex items-baseline justify-between gap-3">
                  <p className="text-sm font-semibold text-white">{offer.label}</p>
                  <p className="text-sm font-semibold" style={{ color: offer.accent }}>
                    {offer.price}
                  </p>
                </div>
                <p className="mt-2 text-sm leading-relaxed text-muted">{offer.blurb}</p>
                <p className="mt-3 text-xs font-semibold" style={{ color: offer.accent }}>
                  {offer.cta} →
                </p>
              </Link>
            ))}
          </div>
          <p className="mt-3 text-xs text-muted">{PRICE_EXCLUDES_VAT}</p>
        </div>
      </section>

      <section className="border-t border-line">
        <div className="mx-auto max-w-6xl space-y-14 px-5 py-14 sm:px-8 sm:py-20">
          <FadeIn className="max-w-2xl">
            <p className="eyebrow">All AI & digital offers</p>
            <h2 className="display mt-4 text-3xl sm:text-4xl">
              Pick a service and get started
            </h2>
          </FadeIn>

          <div className="space-y-12">
            {studioDigitalProducts.map((item, index) => {
              const offer = rotatingOffers.find((entry) => entry.href.endsWith(`#${item.id}`));
              return (
                <FadeIn key={item.id} delay={Math.min(index * 0.03, 0.18)}>
                  <article
                    id={item.id}
                    className="dp-detail scroll-mt-28"
                    style={{ "--accent": item.accent } as CSSProperties}
                  >
                    <div className="dp-detail-media">
                      <Image
                        src={item.image}
                        alt=""
                        fill
                        sizes="(max-width: 1024px) 100vw, 42vw"
                        quality={72}
                        className="object-cover"
                      />
                      <div className="dp-detail-media-veil" aria-hidden />
                    </div>
                    <div className="dp-detail-body">
                      <p
                        className="text-xs font-semibold uppercase tracking-[0.16em]"
                        style={{ color: item.accent }}
                      >
                        {item.kind}
                      </p>
                      <h3 className="mt-3 text-2xl font-extrabold tracking-[-0.02em] text-white sm:text-3xl">{item.name}</h3>
                      {offer ? (
                        <p className="mt-2 text-base font-semibold" style={{ color: item.accent }}>
                          {offer.price}
                        </p>
                      ) : null}
                      <p className="mt-4 text-base leading-relaxed text-soft">{item.summary}</p>
                      <p className="mt-4 text-sm text-muted">
                        <span className="font-medium text-white">Ideal for:</span> {item.idealFor}
                      </p>
                      <ul className="mt-6 space-y-2.5">
                        {item.outcomes.map((outcome) => (
                          <li
                            key={outcome}
                            className="flex gap-3 border-b border-line pb-2.5 text-sm leading-relaxed text-soft last:border-0 last:pb-0"
                          >
                            <span
                              className="mt-1.5 h-1.5 w-1.5 shrink-0 rounded-full"
                              style={{ background: item.accent }}
                              aria-hidden
                            />
                            {outcome}
                          </li>
                        ))}
                      </ul>
                      <div className="mt-8 flex flex-wrap gap-3">
                        <Link
                          href={`/contact?service=${encodeURIComponent(item.name)}`}
                          className="btn btn-primary btn-sm"
                        >
                          Enquire about this
                        </Link>
                        <a
                          href={item.href}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="btn btn-outline btn-sm"
                        >
                          Open on studio ↗
                        </a>
                      </div>
                      <p className="mt-4 text-xs text-muted">{PRICE_EXCLUDES_VAT}</p>
                    </div>
                  </article>
                </FadeIn>
              );
            })}
          </div>
        </div>
      </section>

      <CtaBand
        title="Ready to talk AI?"
        description="Tell us what you need — websites, chatbots, automation or something custom — and we will guide the next step."
        primaryLabel="Get in touch"
        secondaryHref="/digital-products"
        secondaryLabel="Digital products"
      />
    </div>
  );
}

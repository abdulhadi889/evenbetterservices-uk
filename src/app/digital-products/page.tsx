import type { CSSProperties } from "react";
import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { CtaBand } from "@/components/CtaBand";
import { DigitalProductsSection } from "@/components/DigitalProductsSection";
import { FadeIn } from "@/components/FadeIn";
import { PageHero } from "@/components/PageHero";
import { STUDIO_URL, studioDigitalProducts } from "@/content/studio";
import { site } from "@/content/site";

export const metadata: Metadata = {
  title: "Digital Products",
  description: `AI voice agents, WhatsApp assistants, chatbots, automation, CRM, SaaS, web and mobile apps, computer vision, IoT and UI/UX from Even Better Services. Contact ${site.email}.`,
  alternates: { canonical: `${site.url}/digital-products` },
};

export default function DigitalProductsPage() {
  return (
    <div className="bg-transparent">
      <PageHero
        eyebrow="Even Better Services"
        title="Digital products"
        description="Eleven studio offers spanning AI agents, automation, software products and connected systems — browse every card, then read the full detail below."
        compact
      >
        <div className="flex flex-wrap items-center gap-3">
          <Link href="/contact" className="btn btn-primary">
            Talk to us
          </Link>
          <a
            href={`${STUDIO_URL}/services`}
            target="_blank"
            rel="noopener noreferrer"
            className="btn btn-outline"
          >
            Open studio site ↗
          </a>
        </div>
      </PageHero>

      <DigitalProductsSection hideIntro detailsBase="/digital-products" />

      <section className="border-t border-line">
        <div className="mx-auto max-w-6xl space-y-16 px-5 py-14 sm:px-8 sm:py-20">
          <FadeIn className="max-w-2xl">
            <p className="eyebrow">Full detail</p>
            <h2 className="display mt-4 text-3xl sm:text-4xl">
              Everything we offer in digital products
            </h2>
            <p className="mt-4 text-base leading-relaxed text-soft">
              Each product below includes who it is for, what you get and a path to continue on the studio site or enquire with us.
            </p>
          </FadeIn>

          <div className="space-y-14">
            {studioDigitalProducts.map((item, index) => (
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
                    <p className="text-xs font-semibold uppercase tracking-[0.16em]" style={{ color: item.accent }}>
                      {item.kind}
                    </p>
                    <h3 className="mt-3 text-2xl font-extrabold tracking-[-0.02em] text-white sm:text-3xl">{item.name}</h3>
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
                  </div>
                </article>
              </FadeIn>
            ))}
          </div>
        </div>
      </section>

      <CtaBand
        title="Ready to build something digital?"
        description="Tell us which product fits — or describe the problem — and we will guide the next step."
        primaryLabel="Get in touch"
        secondaryHref={STUDIO_URL}
        secondaryLabel="Visit studio"
      />
    </div>
  );
}

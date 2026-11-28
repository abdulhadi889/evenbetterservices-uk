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
          <Link href="/contact" className="btn-brand rounded-full px-5 py-2.5 text-sm font-semibold">
            Talk to us
          </Link>
          <a
            href={`${STUDIO_URL}/services`}
            target="_blank"
            rel="noopener noreferrer"
            className="btn-light rounded-full px-5 py-2.5 text-sm font-semibold"
          >
            Open studio site ↗
          </a>
        </div>
      </PageHero>

      <DigitalProductsSection compact hideIntro detailsBase="/digital-products" />

      <section className="border-t border-white/10">
        <div className="mx-auto max-w-6xl space-y-16 px-5 py-14 sm:px-8 sm:py-20">
          <FadeIn className="max-w-2xl">
            <p className="text-sm font-medium text-[#20b2aa]">Full detail</p>
            <h2 className="display mt-3 text-3xl text-white sm:text-4xl">
              Everything we offer in digital products
            </h2>
            <p className="mt-4 text-base leading-relaxed text-[#c3ccc8]">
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
                    <h3 className="display mt-3 text-2xl text-white sm:text-3xl">{item.name}</h3>
                    <p className="mt-4 text-base leading-relaxed text-[#c3ccc8]">{item.summary}</p>
                    <p className="mt-4 text-sm text-white/55">
                      <span className="font-medium text-white/80">Ideal for:</span> {item.idealFor}
                    </p>
                    <ul className="mt-6 space-y-2.5">
                      {item.outcomes.map((outcome) => (
                        <li
                          key={outcome}
                          className="flex gap-3 border-b border-white/8 pb-2.5 text-sm leading-relaxed text-[#d5dbd8] last:border-0 last:pb-0"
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
                        className="btn-brand rounded-full px-4 py-2.5 text-sm font-semibold"
                      >
                        Enquire about this
                      </Link>
                      <a
                        href={item.href}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="btn-light rounded-full px-4 py-2.5 text-sm font-semibold"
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

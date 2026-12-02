import Link from "next/link";
import type { CSSProperties } from "react";
import { FadeIn } from "@/components/FadeIn";
import { PRICE_EXCLUDES_VAT, rotatingOffers } from "@/content/offers";

/** AI & digital offers band on the home page, with the "from £99" prices. */
export function HomeIntro({ paragraph }: { paragraph: string }) {
  return (
    <section className="section section-glow">
      <div className="shell">
        <FadeIn className="grid gap-8 lg:grid-cols-[1fr_1.1fr] lg:items-end">
          <div>
            <p className="eyebrow is-violet">AI &amp; digital offers</p>
            <h2 className="display mt-4 text-4xl sm:text-5xl">
              Launch faster with <span className="text-gradient-violet">AI from £99.</span>
            </h2>
          </div>
          <p className="lead">{paragraph}</p>
        </FadeIn>

        <div className="mt-10 grid gap-3 sm:grid-cols-2 lg:grid-cols-4">
          {rotatingOffers.map((offer) => (
            <Link
              key={offer.id}
              href={offer.href}
              className="offer-card"
              style={{ "--accent": offer.accent } as CSSProperties}
            >
              <span className="flex items-baseline justify-between gap-3">
                <span className="text-base font-extrabold text-white">{offer.label}</span>
                <span className="offer-price">{offer.price}</span>
              </span>
              <span className="text-sm leading-relaxed text-muted">{offer.blurb}</span>
              <span className="mt-2 text-xs font-bold" style={{ color: offer.accent }}>
                {offer.cta} →
              </span>
            </Link>
          ))}
          <Link href="/ai-services" className="offer-card justify-center border-dashed text-center" style={{ "--accent": "#ff7a3d" } as CSSProperties}>
            <span className="text-base font-extrabold text-orange">See every AI service →</span>
            <span className="text-xs text-muted">Voice, WhatsApp, chatbots, apps &amp; more</span>
          </Link>
        </div>
        <p className="mt-4 text-xs text-muted">{PRICE_EXCLUDES_VAT}</p>
      </div>
    </section>
  );
}

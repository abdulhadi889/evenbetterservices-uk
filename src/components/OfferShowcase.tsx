"use client";

import Link from "next/link";
import { type CSSProperties, useEffect, useState } from "react";
import { christmasPromo, PRICE_EXCLUDES_VAT, rotatingOffers } from "@/content/offers";

export function OfferShowcase() {
  const [index, setIndex] = useState(0);
  const [paused, setPaused] = useState(false);
  const offer = rotatingOffers[index] ?? rotatingOffers[0];

  useEffect(() => {
    if (paused) return;
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const id = window.setInterval(() => {
      setIndex((value) => (value + 1) % rotatingOffers.length);
    }, 5200);
    return () => window.clearInterval(id);
  }, [paused]);

  const go = (direction: -1 | 1) => {
    setIndex((value) => (value + direction + rotatingOffers.length) % rotatingOffers.length);
  };

  return (
    <section
      id="offers"
      className="offer-showcase"
      onMouseEnter={() => setPaused(true)}
      onMouseLeave={() => setPaused(false)}
    >
      <div className="mx-auto grid max-w-6xl gap-4 px-5 py-10 sm:px-8 lg:grid-cols-[0.92fr_1.08fr] lg:gap-5 lg:py-12">
        {christmasPromo.active ? (
          <Link href={christmasPromo.href} className="offer-xmas-card">
            <p className="text-xs font-semibold uppercase tracking-[0.16em] text-[#ffb070]">
              {christmasPromo.title}
            </p>
            <p className="mt-3 display text-4xl text-white sm:text-5xl">{christmasPromo.discount}</p>
            <p className="mt-3 max-w-sm text-sm leading-relaxed text-[#ffd7a8]/90">
              {christmasPromo.message}
            </p>
            <span className="mt-6 inline-flex rounded-full bg-[#ff7a18] px-4 py-2.5 text-sm font-semibold text-[#1a0d04]">
              {christmasPromo.cta} →
            </span>
            <p className="mt-4 text-[11px] text-white/40">{PRICE_EXCLUDES_VAT}</p>
          </Link>
        ) : null}

        <div className="offer-rotate-card" style={{ "--accent": offer.accent } as CSSProperties}>
          <div className="flex items-start justify-between gap-3">
            <div>
              <p className="text-xs font-semibold uppercase tracking-[0.16em] text-white/45">
                Featured digital offer
              </p>
              <h2 key={`${offer.id}-title`} className="display mt-3 text-3xl text-white sm:text-4xl">
                {offer.label}
              </h2>
            </div>
            <p key={`${offer.id}-price`} className="offer-price shrink-0">
              {offer.price}
            </p>
          </div>

          <p key={`${offer.id}-blurb`} className="mt-4 max-w-xl text-sm leading-relaxed text-[#c3ccc8] sm:text-base">
            {offer.blurb}
          </p>

          <div className="mt-6 flex flex-wrap items-center gap-3">
            <Link href={offer.href} className="btn-brand rounded-full px-4 py-2.5 text-sm font-semibold">
              {offer.cta}
            </Link>
            <Link
              href={`/contact?service=${encodeURIComponent(offer.label)}`}
              className="btn-light rounded-full px-4 py-2.5 text-sm font-semibold"
            >
              Enquire
            </Link>
            <div className="ml-auto flex items-center gap-2">
              <button type="button" className="offer-nav-btn" aria-label="Previous offer" onClick={() => go(-1)}>
                ←
              </button>
              <button type="button" className="offer-nav-btn" aria-label="Next offer" onClick={() => go(1)}>
                →
              </button>
            </div>
          </div>

          <div className="mt-5 flex flex-wrap items-center justify-between gap-3">
            <div className="flex flex-wrap gap-1.5" role="tablist" aria-label="Digital offers">
              {rotatingOffers.map((item, i) => (
                <button
                  key={item.id}
                  type="button"
                  role="tab"
                  aria-selected={i === index}
                  className={`offer-chip ${i === index ? "is-active" : ""}`}
                  onClick={() => setIndex(i)}
                >
                  {item.label}
                </button>
              ))}
            </div>
            <p className="text-[11px] text-white/40">{PRICE_EXCLUDES_VAT}</p>
          </div>
        </div>
      </div>
    </section>
  );
}

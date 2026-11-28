"use client";

import Link from "next/link";
import { type CSSProperties, useEffect, useState } from "react";
import { christmasPromo, PRICE_EXCLUDES_VAT, rotatingOffers } from "@/content/offers";

export function PromoBar() {
  const [index, setIndex] = useState(0);
  const [paused, setPaused] = useState(false);

  useEffect(() => {
    if (paused) return;
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const id = window.setInterval(() => {
      setIndex((value) => (value + 1) % rotatingOffers.length);
    }, 3800);
    return () => window.clearInterval(id);
  }, [paused]);

  const offer = rotatingOffers[index] ?? rotatingOffers[0];

  return (
    <div className="promo-stack">
      {christmasPromo.active ? (
        <Link href={christmasPromo.href} className="promo-xmas">
          <span className="promo-xmas-tag">{christmasPromo.title}</span>
          <span className="promo-xmas-copy">{christmasPromo.message}</span>
          <span className="promo-xmas-cta" aria-hidden>
            View offers →
          </span>
        </Link>
      ) : null}

      <div
        className="promo-rotator"
        onMouseEnter={() => setPaused(true)}
        onMouseLeave={() => setPaused(false)}
      >
        <Link
          key={offer.id}
          href={offer.href}
          className="promo-rotator-slide"
          style={{ "--accent": offer.accent } as CSSProperties}
        >
          <span className="promo-rotator-label">{offer.label}</span>
          <span className="promo-rotator-price">{offer.price}</span>
          <span className="promo-rotator-cta">Find out more →</span>
        </Link>
        <div className="promo-rotator-dots" role="tablist" aria-label="Offers">
          {rotatingOffers.map((item, i) => (
            <button
              key={item.id}
              type="button"
              role="tab"
              aria-selected={i === index}
              aria-label={item.label}
              className={`promo-dot ${i === index ? "is-active" : ""}`}
              onClick={() => setIndex(i)}
            />
          ))}
        </div>
        <p className="promo-vat">{PRICE_EXCLUDES_VAT}</p>
      </div>
    </div>
  );
}

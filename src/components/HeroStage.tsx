"use client";

import Link from "next/link";
import { type CSSProperties, useEffect, useState } from "react";
import { christmasPromo, PRICE_EXCLUDES_VAT, rotatingOffers } from "@/content/offers";

const ROTATE_MS = 4800;

export function HeroStage({ lead }: { lead: string }) {
  const [index, setIndex] = useState(0);
  const [paused, setPaused] = useState(false);
  const [tick, setTick] = useState(0);
  const offer = rotatingOffers[index] ?? rotatingOffers[0];

  useEffect(() => {
    if (paused) return;
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const id = window.setInterval(() => {
      setIndex((value) => (value + 1) % rotatingOffers.length);
      setTick((value) => value + 1);
    }, ROTATE_MS);
    return () => window.clearInterval(id);
  }, [paused]);

  const go = (direction: -1 | 1) => {
    setIndex((value) => (value + direction + rotatingOffers.length) % rotatingOffers.length);
    setTick((value) => value + 1);
  };

  return (
    <section className="hero-stage relative flex min-h-[calc(100svh-4.25rem)] items-center justify-center overflow-hidden px-4 py-8 sm:px-8 sm:py-10">
      <div className="hero-aurora" aria-hidden>
        <span className="hero-orb hero-orb-teal" />
        <span className="hero-orb hero-orb-amber" />
        <span className="hero-orb hero-orb-rose" />
        <span className="hero-orb hero-orb-gold" />
      </div>
      <p className="ghost-title" aria-hidden>
        Even Better
      </p>

      <div className="relative z-10 flex w-full max-w-5xl flex-col gap-4">
        <div className="stage-card flex flex-col overflow-hidden">
          {christmasPromo.active ? (
            <Link href={christmasPromo.href} className="hero-live-banner hero-live-banner-xmas">
              <span className="xmas-lights" aria-hidden>
                {Array.from({ length: 12 }, (_, bulb) => (
                  <i key={bulb} />
                ))}
              </span>
              <span className="xmas-shimmer" aria-hidden />
              <span className="hero-live-lead">
                <span className="hero-live-pulse" aria-hidden />
                <span className="hero-live-tag">Live · {christmasPromo.title}</span>
                <span className="xmas-badge">{christmasPromo.discount}</span>
              </span>
              <span className="hero-live-main">{christmasPromo.message}</span>
              <span className="hero-live-action">
                {christmasPromo.cta}
                <span aria-hidden>→</span>
              </span>
            </Link>
          ) : null}

          <div className="hero-copy px-5 pb-2 pt-8 text-center sm:px-12 sm:pt-10">
            <div className="flex flex-wrap items-center justify-center gap-2">
              <span className="hero-chip hero-chip-hot">Products · Services</span>
              <span className="hero-chip hero-chip-place">Greater Manchester</span>
            </div>
            <h1 className="hero-title mx-auto mt-5 max-w-3xl text-[2.35rem] font-semibold leading-[1.05] tracking-[-0.04em] sm:text-5xl lg:text-6xl">
              Welcome to Even Better Services
            </h1>
            <p className="hero-lead mx-auto mt-3 max-w-xl text-sm leading-relaxed sm:text-base">{lead}</p>
            <div className="mt-6 flex flex-wrap items-center justify-center gap-3">
              <a href="#services" className="btn-brand hero-cta-primary rounded-full px-5 py-2.5 text-sm font-semibold">
                Our services
              </a>
              <a href="/ai-services" className="hero-cta-secondary rounded-full px-5 py-2.5 text-sm font-semibold">
                AI services
              </a>
            </div>
          </div>

          <div className="horizon" aria-hidden>
            <div className="light-arc" />
          </div>
        </div>

        <div
          className="hero-spotlight"
          style={{ "--accent": offer.accent } as CSSProperties}
          onMouseEnter={() => setPaused(true)}
          onMouseLeave={() => setPaused(false)}
        >
          <div key={`bar-${tick}`} className={`hero-spotlight-progress ${paused ? "is-paused" : ""}`} aria-hidden />

          <div className="hero-spotlight-inner">
            <div className="hero-spotlight-copy">
              <p className="hero-spotlight-kicker">
                <span className="hero-live-pulse is-teal" aria-hidden />
                Now featuring
              </p>
              <div key={offer.id} className="hero-spotlight-swap">
                <h2 className="hero-spotlight-title">{offer.label}</h2>
                <p className="hero-spotlight-price">{offer.price}</p>
              </div>
            </div>

            <div className="hero-spotlight-actions">
              <Link href={offer.href} className="hero-spotlight-cta">
                {offer.cta}
              </Link>
              <div className="hero-spotlight-nav">
                <button type="button" aria-label="Previous offer" onClick={() => go(-1)}>
                  ←
                </button>
                <span>
                  {index + 1}/{rotatingOffers.length}
                </span>
                <button type="button" aria-label="Next offer" onClick={() => go(1)}>
                  →
                </button>
              </div>
            </div>
          </div>

          <p className="hero-spotlight-vat">{PRICE_EXCLUDES_VAT}</p>
        </div>
      </div>
    </section>
  );
}

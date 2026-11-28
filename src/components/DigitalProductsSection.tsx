"use client";

import Image from "next/image";
import Link from "next/link";
import { type CSSProperties, useEffect, useRef, useState } from "react";
import { studioDigitalProducts } from "@/content/studio";

type Props = {
  compact?: boolean;
  /** When true, omit the section chrome heading (page already has a hero). */
  hideIntro?: boolean;
  /** Local page for full details; cards link here by default. */
  detailsBase?: string;
};

export function DigitalProductsSection({
  compact = false,
  hideIntro = false,
  detailsBase = "/digital-products",
}: Props) {
  const sectionRef = useRef<HTMLElement>(null);
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    const el = sectionRef.current;
    if (!el) return;
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
      setVisible(true);
      return;
    }
    const io = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setVisible(true);
          io.disconnect();
        }
      },
      { threshold: 0.08, rootMargin: "0px 0px -4% 0px" },
    );
    io.observe(el);
    const safety = window.setTimeout(() => setVisible(true), 1600);
    return () => {
      io.disconnect();
      window.clearTimeout(safety);
    };
  }, []);

  return (
    <section
      id="digital-products"
      ref={sectionRef}
      className={`dp-section ${visible ? "is-visible" : ""} ${compact ? "is-compact" : ""} ${hideIntro ? "is-headless" : ""}`}
    >
      <div className="relative mx-auto max-w-6xl px-5 sm:px-8">
        {!hideIntro ? (
          <div className="dp-head">
            <p className="text-sm font-medium text-[#20b2aa]">Digital products</p>
            <div className="mt-3 flex flex-col gap-4 lg:flex-row lg:items-end lg:justify-between">
              <div className="max-w-2xl">
                <h2 className="display text-3xl text-white sm:text-4xl lg:text-5xl">
                  AI, software and products from the Even Better studio.
                </h2>
                <p className="mt-4 text-base leading-relaxed text-white/65">
                  Eleven digital offers — from voice and chat agents to SaaS, mobile apps and connected systems.
                </p>
              </div>
              <Link href={detailsBase} className="dp-studio-link">
                All digital products
                <span aria-hidden>→</span>
              </Link>
            </div>
          </div>
        ) : null}

        <div className="dp-grid">
          {studioDigitalProducts.map((item, index) => (
            <Link
              key={item.id}
              href={`${detailsBase}#${item.id}`}
              className="dp-card"
              style={{ "--accent": item.accent, "--i": index } as CSSProperties}
            >
              <div className="dp-card-visual" aria-hidden>
                <Image
                  className="dp-card-photo"
                  src={item.image}
                  alt=""
                  fill
                  sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 33vw"
                  quality={70}
                />
                <div className="dp-card-visual-veil" />
              </div>
              <div className="dp-card-body">
                <span className="dp-card-tag">{item.kind}</span>
                <h3 className="dp-card-title">{item.name}</h3>
                <p className="dp-card-copy">{item.blurb}</p>
                <span className="dp-card-cta">
                  View details
                  <span aria-hidden>→</span>
                </span>
              </div>
            </Link>
          ))}
        </div>
      </div>
    </section>
  );
}

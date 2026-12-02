"use client";

import Link from "next/link";
import { useEffect, useRef, useState, type CSSProperties, type ReactNode } from "react";
import { FadeIn } from "@/components/FadeIn";
import { ServiceIcon } from "@/components/ServiceIcon";
import {
  largeBrandPillars,
  smallBrandPillars,
  type BrandPillar,
} from "@/content/services";

function PillarShell({
  pillar,
  index,
  children,
  large = false,
}: {
  pillar: BrandPillar;
  index: number;
  children: ReactNode;
  large?: boolean;
}) {
  const ref = useRef<HTMLDivElement>(null);
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
      setVisible(true);
      return;
    }
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setVisible(true);
          observer.disconnect();
        }
      },
      { threshold: 0.18, rootMargin: "0px 0px -8% 0px" },
    );
    observer.observe(el);
    return () => observer.disconnect();
  }, []);

  const style = {
    "--accent": pillar.accent,
    "--glow": pillar.glow,
    "--delay": `${index * 110}ms`,
  } as CSSProperties;

  return (
    <div
      ref={ref}
      className={`pillar-card ${large ? "is-large" : "is-small"} ${visible ? "is-visible" : ""}`}
      style={style}
    >
      {children}
    </div>
  );
}

function SmallPillarBody({ pillar, index }: { pillar: BrandPillar; index: number }) {
  return (
    <>
      <span className="pillar-shine" aria-hidden />
      <span className="pillar-orb" aria-hidden />

      <div className="relative z-[1] flex h-full flex-col">
        <div className="flex items-start justify-between gap-3">
          <span className="pillar-icon pillar-icon-sm">
            <ServiceIcon slug={pillar.iconSlug} className="h-5 w-5" color="currentColor" />
          </span>
          <span className="pillar-index">0{index + 1}</span>
        </div>

        <p className="pillar-tagline mt-5">{pillar.tagline}</p>
        <h3 className="mt-1.5 text-[1.15rem] font-extrabold leading-tight tracking-[-0.03em] text-white sm:text-[1.25rem]">
          {pillar.name}
        </h3>
        {pillar.shortName ? (
          <p className="mt-1 text-[0.7rem] font-semibold uppercase tracking-[0.12em] text-muted">
            {pillar.shortName}
          </p>
        ) : null}
        <p className="mt-2 text-sm leading-relaxed text-soft">{pillar.copy}</p>

        <span className="pillar-cta mt-auto pt-4">
          {pillar.cta}
          <svg className="h-4 w-4" viewBox="0 0 16 16" fill="none" aria-hidden>
            <path
              d="M3 8h10M9 4l4 4-4 4"
              stroke="currentColor"
              strokeWidth="1.6"
              strokeLinecap="round"
              strokeLinejoin="round"
            />
          </svg>
        </span>
      </div>
    </>
  );
}

function LargePillarBody({ pillar }: { pillar: BrandPillar }) {
  return (
    <>
      <span className="pillar-shine" aria-hidden />
      <span className="pillar-orb pillar-orb-large" aria-hidden />
      <span className="pillar-grid" aria-hidden />

      <div className="relative z-[1] grid h-full gap-8 lg:grid-cols-[1.1fr_0.9fr] lg:items-center">
        <div>
          <div className="flex items-center gap-4">
            <span className="pillar-icon">
              <ServiceIcon slug={pillar.iconSlug} className="h-7 w-7" color="currentColor" />
            </span>
            <span className="pillar-index">Featured</span>
          </div>

          <p className="pillar-tagline mt-7">{pillar.tagline}</p>
          <h3 className="mt-2 text-3xl font-extrabold leading-tight tracking-[-0.03em] text-white sm:text-4xl">
            {pillar.name}
          </h3>
          {pillar.shortName ? (
            <p className="mt-2 text-sm font-semibold uppercase tracking-[0.14em] text-muted">
              {pillar.shortName}
            </p>
          ) : null}
          <p className="mt-4 max-w-xl text-base leading-relaxed text-soft sm:text-lg">{pillar.copy}</p>

          <span className="pillar-cta mt-8 inline-flex border-0 pt-0">
            {pillar.cta}
            <svg className="h-4 w-4" viewBox="0 0 16 16" fill="none" aria-hidden>
              <path
                d="M3 8h10M9 4l4 4-4 4"
                stroke="currentColor"
                strokeWidth="1.6"
                strokeLinecap="round"
                strokeLinejoin="round"
              />
            </svg>
          </span>
        </div>

        <ul className="flex flex-wrap gap-2 lg:justify-end">
          {pillar.points.map((point) => (
            <li key={point} className="pillar-chip pillar-chip-lg">
              {point}
            </li>
          ))}
        </ul>
      </div>
    </>
  );
}

function PillarCard({
  pillar,
  index,
  large = false,
}: {
  pillar: BrandPillar;
  index: number;
  large?: boolean;
}) {
  const inner = large ? <LargePillarBody pillar={pillar} /> : <SmallPillarBody pillar={pillar} index={index} />;

  return (
    <PillarShell pillar={pillar} index={index} large={large}>
      {pillar.external ? (
        <a href={pillar.href} target="_blank" rel="noopener noreferrer" className="pillar-link">
          {inner}
        </a>
      ) : (
        <Link href={pillar.href} className="pillar-link">
          {inner}
        </Link>
      )}
    </PillarShell>
  );
}

export function BrandPillars() {
  return (
    <div className="brand-pillars">
      <FadeIn className="flex flex-col gap-4 lg:flex-row lg:items-end lg:justify-between">
        <div className="max-w-2xl">
          <p className="eyebrow is-orange">Our businesses</p>
          <h2 className="display mt-4 text-4xl sm:text-5xl">
            Built to go <span className="text-gradient">even better.</span>
          </h2>
        </div>
        <p className="max-w-md text-base leading-relaxed text-muted">
          Training, business growth and EBST up top — with EBP featured below.
        </p>
      </FadeIn>

      <div className="mt-10 grid gap-4 sm:grid-cols-3 sm:gap-5">
        {smallBrandPillars.map((pillar, index) => (
          <PillarCard key={pillar.id} pillar={pillar} index={index} />
        ))}
      </div>

      <div className="mt-5">
        {largeBrandPillars.map((pillar, index) => (
          <PillarCard key={pillar.id} pillar={pillar} index={index + 3} large />
        ))}
      </div>
    </div>
  );
}

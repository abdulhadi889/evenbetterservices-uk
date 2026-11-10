"use client";

import type { ReactNode } from "react";
import { TextReveal } from "@/components/TextReveal";

type Props = {
  eyebrow?: string;
  title: string;
  description?: string;
  children?: ReactNode;
  accent?: string;
  compact?: boolean;
};

export function PageHero({
  eyebrow,
  title,
  description,
  children,
  compact = false,
}: Props) {
  return (
    <section
      className={`relative isolate overflow-hidden bg-white text-[#0A2540] ${
        compact ? "pt-28" : "pt-28"
      }`}
    >
      <div
        aria-hidden
        className="pointer-events-none absolute inset-0"
        style={{
          background:
            "radial-gradient(ellipse 50% 80% at 100% 0%, rgba(32,178,170,0.16), transparent 55%)",
        }}
      />
      <div
        className={`relative mx-auto flex max-w-6xl flex-col px-5 sm:px-8 ${
          compact ? "pb-12 pt-6 sm:pb-14" : "pb-16 pt-8 sm:pb-20"
        }`}
      >
        {eyebrow ? (
          <TextReveal
            as="p"
            delay={0.05}
            className="text-xs font-semibold uppercase tracking-[0.18em] text-[#20B2AA]"
          >
            {eyebrow}
          </TextReveal>
        ) : null}
        <TextReveal
          as="h1"
          delay={0.12}
          className="mt-3 max-w-4xl text-4xl font-bold leading-tight tracking-tight text-[#0A2540] sm:text-5xl"
        >
          {title}
        </TextReveal>
        {description ? (
          <TextReveal
            as="p"
            delay={0.22}
            className="mt-4 max-w-2xl text-base leading-relaxed text-[#333333] sm:text-lg"
          >
            {description}
          </TextReveal>
        ) : null}
        {children ? (
          <TextReveal as="div" delay={0.3} className="mt-8">
            {children}
          </TextReveal>
        ) : null}
      </div>
    </section>
  );
}

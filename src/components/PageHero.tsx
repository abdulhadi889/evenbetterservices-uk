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
    <section className="page-hero relative isolate overflow-hidden border-b border-white/10 text-white">
      <div className="page-hero-glow" aria-hidden />
      <div className="page-hero-line" aria-hidden />
      <div
        className={`relative mx-auto flex max-w-6xl flex-col px-5 sm:px-8 ${
          compact ? "py-12 sm:py-14" : "py-16 sm:py-20"
        }`}
      >
        {eyebrow ? (
          <TextReveal as="p" delay={0.05} className="eyebrow">
            {eyebrow}
          </TextReveal>
        ) : null}
        <TextReveal as="h1" delay={0.12} className="display mt-4 max-w-4xl text-4xl text-white sm:text-6xl">
          {title}
        </TextReveal>
        {description ? (
          <TextReveal
            as="p"
            delay={0.22}
            className="mt-4 max-w-2xl text-base leading-relaxed text-[#c3ccc8] sm:text-lg"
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

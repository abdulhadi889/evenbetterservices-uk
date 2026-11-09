"use client";

import type { ReactNode } from "react";
import { AmbientCanvas } from "@/components/AmbientCanvas";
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
  accent = "#2bb673",
  compact = false,
}: Props) {
  return (
    <section
      className={`relative isolate overflow-hidden bg-ink text-white ${
        compact ? "pt-28 sm:pt-32" : "min-h-[58svh] pt-28 sm:min-h-[64svh] sm:pt-32"
      }`}
    >
      <div
        aria-hidden
        className="pointer-events-none absolute inset-0"
        style={{
          background:
            "radial-gradient(ellipse 55% 50% at 88% 18%, rgba(31,170,108,0.28), transparent 55%), radial-gradient(ellipse 40% 45% at 8% 85%, rgba(12,28,52,0.95), transparent 60%), linear-gradient(165deg, #060d16 0%, #0b1f3a 48%, #07111f 100%)",
        }}
      />
      <div
        aria-hidden
        className="pointer-events-none absolute inset-0 opacity-[0.12]"
        style={{
          backgroundImage:
            "linear-gradient(rgba(255,255,255,0.09) 1px, transparent 1px), linear-gradient(90deg, rgba(255,255,255,0.09) 1px, transparent 1px)",
          backgroundSize: "56px 56px",
          maskImage: "linear-gradient(to bottom, black 40%, transparent)",
        }}
      />
      <AmbientCanvas accent={accent} />

      <div
        className={`relative mx-auto flex max-w-6xl flex-col justify-end px-5 sm:px-8 ${
          compact ? "pb-14 pt-8 sm:pb-16" : "pb-16 pt-10 sm:pb-24 sm:pt-16"
        }`}
      >
        {eyebrow ? (
          <TextReveal
            as="p"
            delay={0.05}
            className="font-[family-name:var(--font-display)] text-sm font-semibold uppercase tracking-[0.24em] text-green-bright"
          >
            {eyebrow}
          </TextReveal>
        ) : null}
        <TextReveal
          as="h1"
          delay={0.12}
          className="mt-5 max-w-4xl font-[family-name:var(--font-display)] text-[2.55rem] font-extrabold leading-[1.02] tracking-tight sm:text-6xl lg:text-7xl"
        >
          {title}
        </TextReveal>
        {description ? (
          <TextReveal
            as="p"
            delay={0.22}
            className="mt-6 max-w-2xl text-base leading-relaxed text-white/72 sm:text-lg"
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

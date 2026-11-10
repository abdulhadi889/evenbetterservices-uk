import type { ReactNode } from "react";
import { Reveal } from "@/components/Reveal";

type Props = {
  eyebrow: string;
  title: string;
  description?: string;
  children?: ReactNode;
  tone?: "plain" | "mist" | "teal";
};

const tones = {
  plain: "border-b border-line bg-white",
  mist: "border-b border-line bg-[color-mix(in_srgb,var(--navy)_4%,white)]",
  teal: "border-b border-line bg-[color-mix(in_srgb,var(--teal)_6%,white)]",
} as const;

/** Elegant page masthead — Inter hierarchy within brand colours. */
export function PageIntro({
  eyebrow,
  title,
  description,
  children,
  tone = "mist",
}: Props) {
  return (
    <section className={`relative overflow-hidden ${tones[tone]}`}>
      <div
        aria-hidden
        className="pointer-events-none absolute -right-16 top-0 h-56 w-56 rounded-full bg-teal/10 blur-3xl"
      />
      <div className="relative mx-auto max-w-6xl px-5 py-16 sm:px-8 sm:py-20">
        <Reveal>
          <p className="text-[11px] font-semibold uppercase tracking-[0.22em] text-teal">
            {eyebrow}
          </p>
          <h1 className="display-title mt-4 max-w-3xl text-4xl text-navy sm:text-5xl lg:text-[3.35rem]">
            {title}
          </h1>
          {description ? (
            <p className="lede mt-5 max-w-2xl text-[var(--text)]">{description}</p>
          ) : null}
          {children}
        </Reveal>
      </div>
    </section>
  );
}

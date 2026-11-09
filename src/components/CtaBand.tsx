import Link from "next/link";
import { Reveal } from "@/components/Reveal";

type Props = {
  title: string;
  description?: string;
  primaryHref?: string;
  primaryLabel?: string;
  secondaryHref?: string;
  secondaryLabel?: string;
};

export function CtaBand({
  title,
  description,
  primaryHref = "/contact",
  primaryLabel = "Contacts",
  secondaryHref,
  secondaryLabel,
}: Props) {
  return (
    <section className="relative overflow-hidden bg-ink text-white">
      <div
        aria-hidden
        className="pointer-events-none absolute inset-0"
        style={{
          background:
            "radial-gradient(ellipse 50% 80% at 100% 50%, rgba(43,182,115,0.22), transparent 60%), linear-gradient(120deg, #070f1a, #0b1f3a 55%, #07111f)",
        }}
      />
      <div className="relative mx-auto flex max-w-6xl flex-col gap-8 px-5 py-20 sm:px-8 sm:py-24 lg:flex-row lg:items-end lg:justify-between">
        <Reveal>
          <div className="max-w-2xl">
            <p className="text-sm font-semibold uppercase tracking-[0.2em] text-green-bright">
              Next step
            </p>
            <h2 className="mt-3 font-[family-name:var(--font-display)] text-3xl font-bold tracking-tight sm:text-5xl">
              {title}
            </h2>
            {description ? (
              <p className="mt-4 text-base leading-relaxed text-white/70 sm:text-lg">
                {description}
              </p>
            ) : null}
          </div>
        </Reveal>
        <Reveal delay={0.1}>
          <div className="flex flex-wrap gap-3">
            <Link
              href={primaryHref}
              className="rounded-full bg-green px-6 py-3 text-sm font-semibold text-white transition hover:bg-green-bright"
            >
              {primaryLabel}
            </Link>
            {secondaryHref && secondaryLabel ? (
              <Link
                href={secondaryHref}
                className="rounded-full border border-white/25 bg-white/5 px-6 py-3 text-sm font-semibold text-white backdrop-blur transition hover:bg-white/10"
              >
                {secondaryLabel}
              </Link>
            ) : null}
          </div>
        </Reveal>
      </div>
    </section>
  );
}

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
    <section className="relative overflow-hidden border-y border-white/10">
      <div
        aria-hidden
        className="pointer-events-none absolute inset-0"
        style={{
          background:
            "radial-gradient(ellipse 55% 90% at 100% 50%, rgba(166,124,82,0.14), transparent 55%), linear-gradient(120deg, #100e0c, #1c1915 55%, #100e0c)",
        }}
      />
      <div className="relative mx-auto flex max-w-6xl flex-col gap-6 px-5 py-14 sm:px-8 sm:py-16 lg:flex-row lg:items-end lg:justify-between">
        <Reveal>
          <div className="max-w-xl">
            <h2 className="font-[family-name:var(--font-display)] text-3xl tracking-tight text-ink-text sm:text-5xl">
              {title}
            </h2>
            {description ? (
              <p className="mt-2 text-sm font-light text-muted sm:text-base">
                {description}
              </p>
            ) : null}
          </div>
        </Reveal>
        <Reveal delay={0.1}>
          <div className="flex flex-wrap gap-3">
            <Link
              href={primaryHref}
              className="rounded-full bg-green px-6 py-3 text-sm font-semibold text-ink transition hover:bg-green-bright"
            >
              {primaryLabel}
            </Link>
            {secondaryHref && secondaryLabel ? (
              <Link
                href={secondaryHref}
                className="rounded-full border border-white/20 bg-white/5 px-6 py-3 text-sm font-semibold text-white backdrop-blur transition hover:bg-white/10"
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

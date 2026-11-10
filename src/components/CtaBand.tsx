import Link from "next/link";
import type { ReactNode } from "react";
import { Reveal } from "@/components/Reveal";

type Props = {
  title: string;
  description?: string;
  primaryHref?: string;
  primaryLabel?: string;
  secondaryHref?: string;
  secondaryLabel?: string;
};

function SmartLink({
  href,
  className,
  children,
}: {
  href: string;
  className: string;
  children: ReactNode;
}) {
  const external = /^https?:\/\//i.test(href);
  if (external) {
    return (
      <a href={href} target="_blank" rel="noopener noreferrer" className={className}>
        {children}
      </a>
    );
  }
  return (
    <Link href={href} className={className}>
      {children}
    </Link>
  );
}

export function CtaBand({
  title,
  description,
  primaryHref = "/contact",
  primaryLabel = "Contacts",
  secondaryHref,
  secondaryLabel,
}: Props) {
  return (
    <section className="relative overflow-hidden border-y border-white/[0.06]">
      <div
        aria-hidden
        className="pointer-events-none absolute inset-0"
        style={{
          background:
            "radial-gradient(ellipse 55% 90% at 100% 50%, rgba(46,196,182,0.18), transparent 55%), linear-gradient(120deg, #03070c, #0a1420 55%, #03070c)",
        }}
      />
      <div className="relative mx-auto flex max-w-6xl flex-col gap-5 px-5 py-12 sm:px-8 sm:py-14 lg:flex-row lg:items-end lg:justify-between">
        <Reveal>
          <div className="max-w-xl">
            <h2 className="font-[family-name:var(--font-display)] text-3xl font-extrabold tracking-tight text-ink-text sm:text-4xl">
              {title}
            </h2>
            {description ? (
              <p className="mt-2 text-sm text-muted sm:text-base">{description}</p>
            ) : null}
          </div>
        </Reveal>
        <Reveal delay={0.08}>
          <div className="flex flex-wrap gap-3">
            <SmartLink
              href={primaryHref}
              className="rounded-full bg-green px-6 py-3 text-sm font-semibold text-ink transition hover:bg-green-bright"
            >
              {primaryLabel}
            </SmartLink>
            {secondaryHref && secondaryLabel ? (
              <SmartLink
                href={secondaryHref}
                className="rounded-full border border-green/35 px-6 py-3 text-sm font-semibold text-ink-text transition hover:border-green/60"
              >
                {secondaryLabel}
              </SmartLink>
            ) : null}
          </div>
        </Reveal>
      </div>
    </section>
  );
}

import Link from "next/link";
import type { ReactNode } from "react";
import { FadeIn } from "@/components/FadeIn";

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
  const absolute = /^(https?:|mailto:|tel:)/i.test(href);
  if (absolute) {
    const newTab = /^https?:\/\//i.test(href);
    return (
      <a
        href={href}
        className={className}
        {...(newTab ? { target: "_blank", rel: "noopener noreferrer" } : {})}
      >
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
  primaryLabel = "Get in touch",
  secondaryHref,
  secondaryLabel,
}: Props) {
  return (
    <section className="shell py-10 sm:py-14">
      <FadeIn>
        <div className="cta-band flex flex-col gap-7 px-6 py-10 sm:px-12 sm:py-14 lg:flex-row lg:items-center lg:justify-between">
          <div className="max-w-xl">
            <h2 className="display text-3xl sm:text-4xl">{title}</h2>
            {description ? <p className="mt-3 text-base leading-relaxed text-soft">{description}</p> : null}
          </div>
          <div className="flex flex-wrap gap-3">
            <SmartLink href={primaryHref} className="btn btn-primary">
              {primaryLabel}
              <span className="arrow" aria-hidden>
                →
              </span>
            </SmartLink>
            {secondaryHref && secondaryLabel ? (
              <SmartLink href={secondaryHref} className="btn btn-outline">
                {secondaryLabel}
              </SmartLink>
            ) : null}
          </div>
        </div>
      </FadeIn>
    </section>
  );
}

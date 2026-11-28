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
    <section className="px-5 py-8 sm:px-8">
      <FadeIn>
        <div className="premium-card mx-auto flex max-w-6xl flex-col gap-5 px-6 py-10 sm:px-10 lg:flex-row lg:items-center lg:justify-between">
          <div className="max-w-xl">
            <h2 className="display text-3xl text-white sm:text-4xl">{title}</h2>
            {description ? (
              <p className="mt-2 text-base leading-relaxed text-[#b7c0d0]">{description}</p>
            ) : null}
          </div>
          <div className="flex flex-wrap gap-3">
            <SmartLink href={primaryHref} className="btn-brand rounded-md px-5 py-3 text-sm font-semibold">
              {primaryLabel}
            </SmartLink>
            {secondaryHref && secondaryLabel ? (
              <SmartLink
                href={secondaryHref}
                className="btn-light rounded-md px-5 py-3 text-sm font-semibold"
              >
                {secondaryLabel}
              </SmartLink>
            ) : null}
          </div>
        </div>
      </FadeIn>
    </section>
  );
}

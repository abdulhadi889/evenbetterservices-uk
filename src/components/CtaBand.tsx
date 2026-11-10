import Link from "next/link";
import type { ReactNode } from "react";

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
  primaryLabel = "Send Message",
  secondaryHref,
  secondaryLabel,
}: Props) {
  return (
    <section className="border-y border-line bg-[#f4f8f8]">
      <div className="mx-auto flex max-w-6xl flex-col gap-5 px-5 py-12 sm:px-8 lg:flex-row lg:items-center lg:justify-between">
        <div className="max-w-xl">
          <h2 className="text-3xl font-bold tracking-tight text-[#0A2540]">{title}</h2>
          {description ? (
            <p className="mt-2 text-base leading-relaxed text-[#333333]">{description}</p>
          ) : null}
        </div>
        <div className="flex flex-wrap gap-3">
          <SmartLink href={primaryHref} className="btn-brand rounded-lg px-6 py-3 text-sm font-semibold">
            {primaryLabel}
          </SmartLink>
          {secondaryHref && secondaryLabel ? (
            <SmartLink
              href={secondaryHref}
              className="rounded-lg border border-[#0A2540] bg-white px-6 py-3 text-sm font-semibold text-[#0A2540] hover:border-[#26C6C6] hover:text-[#20B2AA]"
            >
              {secondaryLabel}
            </SmartLink>
          ) : null}
        </div>
      </div>
    </section>
  );
}

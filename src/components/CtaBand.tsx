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
  primaryLabel = "Get in touch",
  secondaryHref,
  secondaryLabel,
}: Props) {
  return (
    <section className="band-spectrum">
      <div className="shell flex flex-col gap-6 py-12 lg:flex-row lg:items-center lg:justify-between">
        <div className="max-w-xl">
          <h2 className="display text-3xl text-white sm:text-4xl">{title}</h2>
          {description ? <p className="mt-3 text-base leading-relaxed text-white/80">{description}</p> : null}
        </div>
        <div className="flex flex-wrap gap-3">
          <SmartLink href={primaryHref} className="btn inline-flex bg-white text-navy hover:bg-[#fff1e6]">
            {primaryLabel}
          </SmartLink>
          {secondaryHref && secondaryLabel ? (
            <SmartLink href={secondaryHref} className="btn inline-flex border border-white/40 text-white hover:bg-white/10">
              {secondaryLabel}
            </SmartLink>
          ) : null}
        </div>
      </div>
    </section>
  );
}

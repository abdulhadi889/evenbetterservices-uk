import Link from "next/link";
import type { CSSProperties, ReactNode } from "react";
import { ServiceIcon } from "@/components/ServiceIcon";
import { type Business, featuredBusiness, smallBusinesses } from "@/content/businesses";

function BusinessLink({
  href,
  external,
  className,
  children,
}: {
  href: string;
  external?: boolean;
  className: string;
  children: ReactNode;
}) {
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

function SmallBox({ business, index }: { business: Business; index: number }) {
  return (
    <article className="biz-box" style={{ "--accent": business.accent, "--i": index } as CSSProperties}>
      <div className="biz-box-top">
        <span className="icon-plate biz-icon">
          <ServiceIcon slug={business.icon} className="h-6 w-6" />
        </span>
        <span className="biz-code">{business.code}</span>
      </div>
      <h3 className="biz-name">{business.name}</h3>
      <p className="biz-tagline">{business.tagline}</p>
      <p className="biz-copy">{business.description}</p>
      <ul className="biz-tags">
        {business.highlights.map((item) => (
          <li key={item}>{item}</li>
        ))}
      </ul>
      <BusinessLink href={business.href} external={business.external} className="biz-cta">
        {business.ctaLabel}
        <span aria-hidden>{business.external ? "↗" : "→"}</span>
      </BusinessLink>
    </article>
  );
}

/** EBT, EBB and EBST as three small boxes with EBP in a large box underneath. */
export function BusinessBoxes() {
  const big = featuredBusiness;
  return (
    <div className="biz-layout">
      <div className="biz-row">
        {smallBusinesses.map((business, index) => (
          <SmallBox key={business.code} business={business} index={index} />
        ))}
      </div>

      <article className="biz-feature" style={{ "--accent": big.accent, "--i": 3 } as CSSProperties}>
        <div className="biz-feature-copy">
          <div className="biz-box-top">
            <span className="icon-plate biz-icon is-lg">
              <ServiceIcon slug={big.icon} className="h-8 w-8" />
            </span>
            <span className="biz-code">{big.code}</span>
          </div>
          <h3 className="biz-feature-name">{big.name}</h3>
          <p className="biz-tagline">{big.tagline}</p>
          <p className="biz-feature-text">{big.description}</p>
          <div className="mt-7 flex flex-wrap gap-3">
            <BusinessLink href={big.href} external={big.external} className="btn btn-primary">
              {big.ctaLabel}
              <span className="arrow" aria-hidden>
                →
              </span>
            </BusinessLink>
            {big.secondary ? (
              <BusinessLink href={big.secondary.href} external={big.secondary.external} className="btn btn-outline">
                {big.secondary.label}
              </BusinessLink>
            ) : null}
          </div>
        </div>
        <ul className="biz-feature-grid">
          {big.highlights.map((item, index) => (
            <li key={item} style={{ "--i": index } as CSSProperties}>
              <span className="biz-feature-dot" aria-hidden />
              {item}
            </li>
          ))}
        </ul>
      </article>
    </div>
  );
}

import type { ReactNode } from "react";
import { HeroRibbons } from "@/components/HeroRibbons";

type Props = {
  eyebrow?: string;
  title: string;
  description?: string;
  children?: ReactNode;
  compact?: boolean;
};

/** Inner-page hero: the brand ribbons behind a left-aligned title block. */
export function PageHero({ eyebrow, title, description, children, compact = false }: Props) {
  return (
    <section className="page-hero">
      <HeroRibbons />
      <div className={`shell relative ${compact ? "py-14 sm:py-16" : "py-16 sm:py-24"}`}>
        <div className="hero-enter max-w-3xl">
          {eyebrow ? <p className="eyebrow">{eyebrow}</p> : null}
          <h1 className="page-hero-title mt-4">{title}</h1>
          {description ? <p className="lead mt-5 max-w-2xl">{description}</p> : null}
          {children ? <div className="mt-8">{children}</div> : null}
        </div>
      </div>
    </section>
  );
}

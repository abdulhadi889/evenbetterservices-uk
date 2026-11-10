import type { ReactNode } from "react";

type Props = {
  eyebrow?: string;
  title: string;
  description?: string;
  children?: ReactNode;
  accent?: string;
  compact?: boolean;
};

export function PageHero({ eyebrow, title, description, children, accent }: Props) {
  return (
    <section className="hero-mesh border-b border-line">
      <div className="shell pb-12 pt-10 sm:pb-16 sm:pt-14">
        {accent ? (
          <span
            aria-hidden
            className="mb-5 block h-1.5 w-16 rounded-full"
            style={{ background: accent }}
          />
        ) : null}
        {eyebrow ? <p className="eyebrow">{eyebrow}</p> : null}
        <h1 className="display mt-3 max-w-4xl text-4xl text-navy sm:text-6xl">{title}</h1>
        {description ? (
          <p className="mt-5 max-w-2xl text-base leading-relaxed text-muted sm:text-lg">{description}</p>
        ) : null}
        {children ? <div className="mt-8">{children}</div> : null}
      </div>
    </section>
  );
}

import Link from "next/link";
import type { ReactNode } from "react";

type Variant = "primary" | "secondary" | "ghost";

const styles: Record<Variant, string> = {
  primary:
    "rounded-full bg-green px-6 py-3 text-sm font-semibold tracking-wide text-ink transition hover:bg-green-bright",
  secondary:
    "rounded-full border border-green/35 bg-white/[0.02] px-6 py-3 text-sm font-semibold tracking-wide text-ink-text transition hover:border-green/60 hover:bg-white/[0.05]",
  ghost:
    "inline-flex items-center gap-1.5 text-sm font-semibold tracking-wide text-green-bright transition hover:text-metal-soft",
};

function isExternalHref(href: string) {
  return /^https?:\/\//i.test(href);
}

type Props = {
  href: string;
  children: ReactNode;
  variant?: Variant;
  className?: string;
  external?: boolean;
};

export function Button({
  href,
  children,
  variant = "primary",
  className = "",
  external,
}: Props) {
  const openExternal = external ?? isExternalHref(href);
  const classes = `${styles[variant]} ${className}`.trim();

  if (openExternal) {
    return (
      <a
        href={href}
        target="_blank"
        rel="noopener noreferrer"
        className={classes}
      >
        {children}
      </a>
    );
  }

  return (
    <Link href={href} className={classes}>
      {children}
    </Link>
  );
}

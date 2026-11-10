import Link from "next/link";
import type { ReactNode } from "react";

type Variant = "primary" | "secondary" | "ghost";

const styles: Record<Variant, string> = {
  primary:
    "btn-brand inline-flex items-center justify-center rounded-lg px-6 py-3 text-sm font-semibold transition disabled:cursor-wait disabled:opacity-70",
  secondary:
    "inline-flex items-center justify-center rounded-lg border border-[#0A2540] bg-white px-6 py-3 text-sm font-semibold text-[#0A2540] transition hover:border-[#26C6C6] hover:text-[#20B2AA]",
  ghost:
    "inline-flex items-center gap-1.5 text-sm font-semibold text-[#20B2AA] transition hover:text-[#0A2540]",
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
      <a href={href} target="_blank" rel="noopener noreferrer" className={classes}>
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

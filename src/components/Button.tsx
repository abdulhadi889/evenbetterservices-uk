import Link from "next/link";
import type { ReactNode } from "react";

type Variant = "primary" | "secondary" | "ghost";

const styles: Record<Variant, string> = {
  primary:
    "btn-brand inline-flex items-center justify-center rounded-md px-5 py-3 text-sm font-semibold transition disabled:cursor-wait disabled:opacity-70",
  secondary:
    "btn-light inline-flex items-center justify-center rounded-md px-5 py-3 text-sm font-semibold",
  ghost:
    "inline-flex items-center gap-1.5 text-sm font-semibold text-[#7af6ec] transition hover:text-white",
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

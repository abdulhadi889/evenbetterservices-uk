import Link from "next/link";
import type { ReactNode } from "react";

type Variant = "primary" | "secondary" | "ghost";

const styles: Record<Variant, string> = {
  primary: "btn inline-flex btn-brand",
  secondary: "btn inline-flex btn-navy",
  ghost: "btn inline-flex btn-ghost",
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

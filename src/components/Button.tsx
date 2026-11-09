import Link from "next/link";
import type { ReactNode } from "react";

type Variant = "primary" | "secondary" | "ghost";

const styles: Record<Variant, string> = {
  primary:
    "rounded-full bg-green px-6 py-3 text-sm font-semibold tracking-wide text-ink transition hover:bg-green-bright",
  secondary:
    "rounded-full border border-metal/30 bg-transparent px-6 py-3 text-sm font-medium tracking-wide text-ink-text transition hover:border-metal/55 hover:bg-white/[0.03]",
  ghost:
    "inline-flex items-center gap-1.5 text-sm font-medium tracking-wide text-metal transition hover:text-metal-soft",
};

type Props = {
  href: string;
  children: ReactNode;
  variant?: Variant;
  className?: string;
};

export function Button({
  href,
  children,
  variant = "primary",
  className = "",
}: Props) {
  return (
    <Link href={href} className={`${styles[variant]} ${className}`.trim()}>
      {children}
    </Link>
  );
}

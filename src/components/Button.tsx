import Link from "next/link";
import type { ButtonHTMLAttributes, ReactNode } from "react";

type Variant = "primary" | "secondary" | "ghost";

const styles: Record<Variant, string> = {
  primary: "btn-primary",
  secondary:
    "inline-flex items-center justify-center rounded-lg border border-navy/20 bg-white px-5 py-3 text-sm font-semibold text-navy transition hover:border-teal hover:text-teal",
  ghost:
    "inline-flex items-center gap-1.5 text-sm font-semibold text-navy transition hover:text-teal",
};

type LinkProps = {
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
}: LinkProps) {
  return (
    <Link href={href} className={`${styles[variant]} ${className}`.trim()}>
      {children}
    </Link>
  );
}

type NativeButtonProps = ButtonHTMLAttributes<HTMLButtonElement> & {
  variant?: Variant;
  children: ReactNode;
};

export function ActionButton({
  children,
  variant = "primary",
  className = "",
  ...props
}: NativeButtonProps) {
  return (
    <button
      type="submit"
      className={`${styles[variant]} disabled:cursor-not-allowed disabled:opacity-60 ${className}`.trim()}
      {...props}
    >
      {children}
    </button>
  );
}

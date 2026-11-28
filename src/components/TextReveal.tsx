import type { CSSProperties, ReactNode } from "react";

export function TextReveal({
  children,
  className = "",
  as: Tag = "div",
  delay = 0,
}: {
  children: ReactNode;
  className?: string;
  as?: "h1" | "h2" | "p" | "div";
  delay?: number;
}) {
  return (
    <Tag
      className={`motion-text ${className}`}
      style={{ "--motion-delay": `${delay}s` } as CSSProperties}
    >
      {children}
    </Tag>
  );
}

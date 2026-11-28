"use client";

import { type CSSProperties, type ReactNode, useEffect, useRef } from "react";

export function Reveal({
  children,
  className = "",
  delay = 0,
  y = 18,
}: {
  children: ReactNode;
  className?: string;
  delay?: number;
  y?: number;
}) {
  const ref = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
      el.dataset.animate = "in";
      return;
    }
    el.dataset.animate = "pending";
    const io = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          el.dataset.animate = "in";
          io.disconnect();
        }
      },
      { threshold: 0.14, rootMargin: "0px 0px -5% 0px" },
    );
    io.observe(el);
    const safety = window.setTimeout(() => {
      el.dataset.animate = "in";
    }, 1800);
    return () => {
      io.disconnect();
      window.clearTimeout(safety);
    };
  }, []);

  return (
    <div
      ref={ref}
      className={`motion-reveal ${className}`}
      style={{ "--motion-delay": `${delay}s`, "--motion-y": `${y}px` } as CSSProperties}
    >
      {children}
    </div>
  );
}

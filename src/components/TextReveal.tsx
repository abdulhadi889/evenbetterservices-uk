"use client";

import { useEffect, useRef, type ReactNode } from "react";
import gsap from "gsap";

type Props = {
  children: ReactNode;
  className?: string;
  as?: "h1" | "h2" | "p" | "div";
  delay?: number;
};

export function TextReveal({
  children,
  className,
  as: Tag = "div",
  delay = 0,
}: Props) {
  const ref = useRef<HTMLElement>(null);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;

    const reduceMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (reduceMotion) {
      gsap.set(el, { autoAlpha: 1, y: 0, clipPath: "none" });
      return;
    }

    const ctx = gsap.context(() => {
      gsap.fromTo(
        el,
        { autoAlpha: 0, y: 28, clipPath: "inset(0 0 100% 0)" },
        {
          autoAlpha: 1,
          y: 0,
          clipPath: "inset(0 0 0% 0)",
          duration: 1,
          delay,
          ease: "power3.out",
        },
      );
    }, el);

    const safety = window.setTimeout(() => {
      if (getComputedStyle(el).opacity === "0") {
        gsap.set(el, { autoAlpha: 1, y: 0, clipPath: "none" });
      }
    }, 2000);

    return () => {
      window.clearTimeout(safety);
      ctx.revert();
    };
  }, [delay]);

  return (
    <Tag ref={ref as never} className={className}>
      {children}
    </Tag>
  );
}

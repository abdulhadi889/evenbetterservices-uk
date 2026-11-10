"use client";

import { useEffect, useRef, type ReactNode } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

gsap.registerPlugin(ScrollTrigger);

type RevealProps = {
  children: ReactNode;
  className?: string;
  delay?: number;
  y?: number;
};

export function Reveal({ children, className, delay = 0, y = 28 }: RevealProps) {
  const ref = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;

    const reduceMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (reduceMotion) {
      gsap.set(el, { autoAlpha: 1, y: 0 });
      return;
    }

    const ctx = gsap.context(() => {
      gsap.fromTo(
        el,
        { autoAlpha: 0, y },
        {
          autoAlpha: 1,
          y: 0,
          duration: 0.9,
          delay,
          ease: "power3.out",
          scrollTrigger: {
            trigger: el,
            start: "top 88%",
            once: true,
          },
          // Fail open if ScrollTrigger never fires (off-screen quirks).
          onComplete: () => {
            gsap.set(el, { clearProps: "opacity,visibility,transform" });
          },
        },
      );
    }, el);

    const safety = window.setTimeout(() => {
      if (getComputedStyle(el).opacity === "0") {
        gsap.set(el, { autoAlpha: 1, y: 0 });
      }
    }, 2500);

    return () => {
      window.clearTimeout(safety);
      ctx.revert();
    };
  }, [delay, y]);

  // Visible by default so SSR / no-JS / failed hydration never blank the page.
  return (
    <div ref={ref} className={className}>
      {children}
    </div>
  );
}

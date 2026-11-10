"use client";

import { useEffect, useRef, useState } from "react";
import gsap from "gsap";
import { prefersReducedMotion } from "@/lib/motion";

const GLOBES = [
  { size: 220, top: "12%", left: "8%", duration: 9, fast: false },
  { size: 140, top: "22%", left: "68%", duration: 6, fast: true },
  { size: 180, top: "58%", left: "18%", duration: 8, fast: false },
  { size: 110, top: "64%", left: "72%", duration: 5.5, fast: true },
  { size: 160, top: "38%", left: "42%", duration: 7.5, fast: false },
  { size: 95, top: "10%", left: "48%", duration: 5, fast: true },
  { size: 130, top: "74%", left: "46%", duration: 6.5, fast: true },
];

export function OpeningAnimation() {
  const rootRef = useRef<HTMLDivElement>(null);
  const [done, setDone] = useState(false);

  useEffect(() => {
    if (prefersReducedMotion()) {
      setDone(true);
      window.dispatchEvent(new CustomEvent("ebs:intro-done"));
      return;
    }

    const root = rootRef.current;
    if (!root) return;

    const orbs = root.querySelectorAll<HTMLElement>(".globe-orb");
    const tl = gsap.timeline({
      onComplete: () => {
        setDone(true);
        window.dispatchEvent(new CustomEvent("ebs:intro-done"));
      },
    });

    gsap.set(orbs, { opacity: 0, scale: 0.6 });
    tl.to(orbs, {
      opacity: 0.7,
      scale: 1,
      duration: 0.9,
      stagger: 0.08,
      ease: "power2.out",
    });

    orbs.forEach((orb, i) => {
      const cfg = GLOBES[i];
      gsap.to(orb, {
        rotation: cfg.fast ? -360 : 360,
        x: cfg.fast ? -18 : 14,
        y: cfg.fast ? 12 : -16,
        duration: cfg.duration,
        ease: "none",
        repeat: -1,
        yoyo: true,
      });
    });

    tl.to(
      root,
      {
        opacity: 0,
        duration: 0.85,
        ease: "power2.inOut",
      },
      3.1,
    );

    return () => {
      tl.kill();
      gsap.killTweensOf(orbs);
    };
  }, []);

  if (done) return null;

  return (
    <div
      ref={rootRef}
      aria-hidden
      className="pointer-events-none fixed inset-0 z-[100] overflow-hidden bg-white"
    >
      {GLOBES.map((globe, index) => (
        <span
          key={index}
          className="globe-orb"
          style={{
            width: globe.size,
            height: globe.size,
            top: globe.top,
            left: globe.left,
            animation: "none",
          }}
        />
      ))}
      <p className="absolute inset-x-0 bottom-16 text-center text-xs font-semibold uppercase tracking-[0.24em] text-navy/50">
        Even Better Services
      </p>
    </div>
  );
}

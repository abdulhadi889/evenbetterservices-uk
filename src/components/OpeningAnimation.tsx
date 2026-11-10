"use client";

import { useEffect, useState } from "react";

const GLOBES = [
  { size: 220, top: "12%", left: "8%", duration: "9s", delay: "0s", fast: false },
  { size: 140, top: "22%", left: "68%", duration: "6s", delay: "0.2s", fast: true },
  { size: 180, top: "58%", left: "18%", duration: "8s", delay: "0.1s", fast: false },
  { size: 110, top: "64%", left: "72%", duration: "5.5s", delay: "0.35s", fast: true },
  { size: 160, top: "38%", left: "42%", duration: "7.5s", delay: "0.15s", fast: false },
  { size: 95, top: "10%", left: "48%", duration: "5s", delay: "0.4s", fast: true },
  { size: 130, top: "74%", left: "46%", duration: "6.5s", delay: "0.25s", fast: true },
];

export function OpeningAnimation() {
  const [phase, setPhase] = useState<"playing" | "fading" | "done">("playing");
  const [reduced, setReduced] = useState(false);

  useEffect(() => {
    const mq = window.matchMedia("(prefers-reduced-motion: reduce)");
    const apply = () => setReduced(mq.matches);
    apply();
    mq.addEventListener("change", apply);

    if (mq.matches) {
      setPhase("done");
      return () => mq.removeEventListener("change", apply);
    }

    const fadeTimer = window.setTimeout(() => setPhase("fading"), 3200);
    const doneTimer = window.setTimeout(() => setPhase("done"), 4200);

    return () => {
      mq.removeEventListener("change", apply);
      window.clearTimeout(fadeTimer);
      window.clearTimeout(doneTimer);
    };
  }, []);

  if (phase === "done" || reduced) {
    return null;
  }

  return (
    <div
      aria-hidden
      className={`pointer-events-none fixed inset-0 z-[100] overflow-hidden bg-white transition-opacity duration-700 ${
        phase === "fading" ? "opacity-0" : "opacity-100"
      }`}
    >
      {GLOBES.map((globe, index) => (
        <span
          key={index}
          className={`globe-orb ${globe.fast ? "fast" : ""}`}
          style={{
            width: globe.size,
            height: globe.size,
            top: globe.top,
            left: globe.left,
            animationDuration: globe.duration,
            animationDelay: globe.delay,
            opacity: 0.55 + (index % 3) * 0.1,
          }}
        />
      ))}
    </div>
  );
}

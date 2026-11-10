"use client";

import { useEffect, useState } from "react";

const ORBS = [
  { size: 210, x: "6%", y: "14%", float: 22, spin: 28 },
  { size: 150, x: "70%", y: "8%", float: 18, spin: 22 },
  { size: 96, x: "58%", y: "62%", float: 12, spin: 14 },
  { size: 176, x: "14%", y: "64%", float: 20, spin: 26 },
  { size: 72, x: "44%", y: "36%", float: 10, spin: 12 },
  { size: 118, x: "82%", y: "52%", float: 14, spin: 16 },
];

function Orb({ size }: { size: number }) {
  return (
    <svg width={size} height={size} viewBox="0 0 100 100" fill="none" aria-hidden>
      <circle cx="50" cy="50" r="28" fill="rgba(32,178,170,0.18)" stroke="#20B2AA" strokeWidth="1.3" />
      <ellipse cx="50" cy="50" rx="12" ry="28" stroke="#0A2540" strokeWidth="1" opacity="0.45" />
      <ellipse cx="50" cy="50" rx="28" ry="10" stroke="#20B2AA" strokeWidth="1.1" opacity="0.8" />
      <ellipse
        cx="50"
        cy="50"
        rx="36"
        ry="13"
        stroke="#26C6C6"
        strokeWidth="1.15"
        opacity="0.7"
        transform="rotate(-26 50 50)"
      />
    </svg>
  );
}

/** 5–7 glowing globes on load, then a smooth handoff to the page. */
export function GlobeIntro() {
  const [done, setDone] = useState(false);

  useEffect(() => {
    const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    const timer = window.setTimeout(() => setDone(true), reduce ? 0 : 4600);
    return () => window.clearTimeout(timer);
  }, []);

  if (done) return null;

  return (
    <div
      className="globe-intro pointer-events-none fixed inset-0 z-[80] overflow-hidden bg-white"
      aria-hidden
    >
      <div className="absolute inset-0 bg-[radial-gradient(circle_at_center,rgba(32,178,170,0.08),transparent_60%)]" />
      {ORBS.map((orb) => (
        <span
          key={`${orb.x}-${orb.y}`}
          className="globe-float absolute"
          style={{
            left: orb.x,
            top: orb.y,
            ["--float-dur" as string]: `${orb.float}s`,
          }}
        >
          <span
            className="globe-spin block"
            style={{ ["--spin-dur" as string]: `${orb.spin}s` }}
          >
            <Orb size={orb.size} />
          </span>
        </span>
      ))}
    </div>
  );
}

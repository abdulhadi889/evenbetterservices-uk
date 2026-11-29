"use client";

import { useSyncExternalStore } from "react";

function subscribe(onTick: () => void) {
  const id = window.setInterval(onTick, 1000);
  return () => window.clearInterval(id);
}

// Whole seconds keep the snapshot stable between ticks.
const getNow = () => Math.floor(Date.now() / 1000);
// Server render shows placeholders, so the HTML never mismatches the visitor's clock.
const getServerNow = () => null;

const pad = (value: number) => String(value).padStart(2, "0");

/** Live days / hours / minutes / seconds until the offer ends. */
export function ChristmasCountdown({ endsAt }: { endsAt: string }) {
  const now = useSyncExternalStore(subscribe, getNow, getServerNow);
  const end = Math.floor(new Date(endsAt).getTime() / 1000);
  const left = now === null ? null : Math.max(0, end - now);

  if (left === 0) {
    return <p className="xmas-count-ended">Offer ended — thank you!</p>;
  }

  const units = [
    { label: "Days", value: left === null ? "--" : pad(Math.floor(left / 86400)) },
    { label: "Hrs", value: left === null ? "--" : pad(Math.floor((left % 86400) / 3600)) },
    { label: "Min", value: left === null ? "--" : pad(Math.floor((left % 3600) / 60)) },
    { label: "Sec", value: left === null ? "--" : pad(left % 60) },
  ];

  return (
    <div className="xmas-count" role="timer" aria-label="Time left on the Christmas offer">
      <span className="xmas-count-label">Ends in</span>
      <div className="xmas-count-units">
        {units.map((unit) => (
          <span key={unit.label} className="xmas-count-unit">
            <span className="xmas-count-num">{unit.value}</span>
            <span className="xmas-count-cap">{unit.label}</span>
          </span>
        ))}
      </div>
    </div>
  );
}

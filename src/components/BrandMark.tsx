import { useId } from "react";

type Props = {
  className?: string;
  size?: number;
};

/** Teal globe with orbital lines and a soft glow. */
export function BrandMark({ className = "", size = 40 }: Props) {
  const id = useId().replace(/:/g, "");
  const fill = `eb-fill-${id}`;
  const orbit = `eb-orbit-${id}`;

  return (
    <svg
      width={size}
      height={size}
      viewBox="0 0 64 64"
      fill="none"
      aria-hidden
      className={className}
      style={{ filter: "drop-shadow(0 0 8px rgba(25, 227, 196, 0.45))" }}
    >
      <defs>
        <radialGradient id={fill} cx="0.35" cy="0.3" r="0.8">
          <stop stopColor="#19E3C4" stopOpacity="0.55" />
          <stop offset="1" stopColor="#061226" stopOpacity="0.95" />
        </radialGradient>
        <linearGradient id={orbit} x1="6" y1="16" x2="58" y2="50" gradientUnits="userSpaceOnUse">
          <stop stopColor="#19E3C4" />
          <stop offset="1" stopColor="#22D3EE" />
        </linearGradient>
      </defs>
      <circle cx="32" cy="32" r="16" fill={`url(#${fill})`} stroke="#19E3C4" strokeWidth="1.5" />
      <ellipse cx="32" cy="32" rx="7" ry="16" stroke="#19E3C4" strokeWidth="1.1" opacity="0.85" />
      <ellipse cx="32" cy="32" rx="16" ry="6.2" stroke="#22D3EE" strokeWidth="1.1" opacity="0.7" />
      <ellipse
        cx="32"
        cy="32"
        rx="23"
        ry="8.5"
        stroke={`url(#${orbit})`}
        strokeWidth="1.5"
        transform="rotate(-28 32 32)"
      />
      <ellipse
        cx="32"
        cy="32"
        rx="20"
        ry="7"
        stroke="#19E3C4"
        strokeWidth="1"
        opacity="0.7"
        transform="rotate(38 32 32)"
      />
    </svg>
  );
}

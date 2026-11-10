import { useId } from "react";

type Props = {
  className?: string;
  size?: number;
};

/** Soft teal and navy globe with orbital lines. */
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
    >
      <defs>
        <linearGradient id={fill} x1="10" y1="8" x2="54" y2="58" gradientUnits="userSpaceOnUse">
          <stop stopColor="#20B2AA" stopOpacity="0.45" />
          <stop offset="1" stopColor="#0A2540" stopOpacity="0.9" />
        </linearGradient>
        <linearGradient id={orbit} x1="6" y1="16" x2="58" y2="50" gradientUnits="userSpaceOnUse">
          <stop stopColor="#20B2AA" />
          <stop offset="1" stopColor="#0A2540" />
        </linearGradient>
      </defs>
      <circle cx="32" cy="32" r="16" fill={`url(#${fill})`} stroke="#20B2AA" strokeWidth="1.4" />
      <ellipse cx="32" cy="32" rx="7" ry="16" stroke="#20B2AA" strokeWidth="1.1" opacity="0.85" />
      <ellipse cx="32" cy="32" rx="16" ry="6.2" stroke="#0A2540" strokeWidth="1.15" opacity="0.8" />
      <path d="M16 32h32M32 16v32" stroke="#20B2AA" strokeWidth="0.8" opacity="0.4" />
      <ellipse
        cx="32"
        cy="32"
        rx="22"
        ry="8.5"
        stroke={`url(#${orbit})`}
        strokeWidth="1.35"
        transform="rotate(-28 32 32)"
      />
      <ellipse
        cx="32"
        cy="32"
        rx="19"
        ry="7"
        stroke="#26C6C6"
        strokeWidth="1"
        opacity="0.75"
        transform="rotate(38 32 32)"
      />
    </svg>
  );
}

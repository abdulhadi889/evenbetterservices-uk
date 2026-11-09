type Props = {
  className?: string;
  size?: number;
};

/** Warm bronze monogram mark. */
export function BrandMark({ className = "", size = 28 }: Props) {
  return (
    <svg
      width={size}
      height={size}
      viewBox="0 0 32 32"
      fill="none"
      aria-hidden
      className={className}
    >
      <defs>
        <linearGradient id="eb-bronze" x1="3" y1="2" x2="29" y2="30" gradientUnits="userSpaceOnUse">
          <stop stopColor="#f0e6d8" />
          <stop offset="0.4" stopColor="#c9a87a" />
          <stop offset="1" stopColor="#8a6540" />
        </linearGradient>
        <linearGradient id="eb-fill" x1="8" y1="6" x2="26" y2="28" gradientUnits="userSpaceOnUse">
          <stop stopColor="#26221c" />
          <stop offset="1" stopColor="#15120f" />
        </linearGradient>
      </defs>
      <rect
        x="1.25"
        y="1.25"
        width="29.5"
        height="29.5"
        rx="9"
        fill="url(#eb-fill)"
        stroke="url(#eb-bronze)"
        strokeWidth="1.1"
      />
      <path
        d="M10.1 22.2V9.8h7.3c2.45 0 4 1.3 4 3.25 0 1.4-.8 2.45-2.15 2.9v.1c1.6.35 2.65 1.55 2.65 3.25 0 2.2-1.7 3.8-4.4 3.8H10.1Zm2.65-7.55h4.25c1.25 0 2-.55 2-1.55s-.75-1.5-2-1.5h-4.25v3.05Zm0 5.2h4.7c1.4 0 2.2-.65 2.2-1.65s-.8-1.6-2.2-1.6h-4.7v3.25Z"
        fill="url(#eb-bronze)"
      />
    </svg>
  );
}

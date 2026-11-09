type Props = {
  className?: string;
  size?: number;
};

/** Wordmark companion — soft metallic EB monogram. */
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
        <linearGradient id="eb-metal" x1="4" y1="2" x2="28" y2="30" gradientUnits="userSpaceOnUse">
          <stop stopColor="#d2d6db" />
          <stop offset="0.45" stopColor="#7fa894" />
          <stop offset="1" stopColor="#a7aeb6" />
        </linearGradient>
        <linearGradient id="eb-fill" x1="8" y1="8" x2="24" y2="24" gradientUnits="userSpaceOnUse">
          <stop stopColor="#1c222b" />
          <stop offset="1" stopColor="#12161c" />
        </linearGradient>
      </defs>
      <rect x="1.5" y="1.5" width="29" height="29" rx="8" fill="url(#eb-fill)" stroke="url(#eb-metal)" strokeWidth="1.2" />
      <path
        d="M10.2 22V10h7.1c2.35 0 3.85 1.25 3.85 3.15 0 1.35-.75 2.4-2.05 2.85v.1c1.55.35 2.55 1.5 2.55 3.15 0 2.15-1.65 3.65-4.2 3.65H10.2Zm2.55-7.35h4.15c1.2 0 1.9-.55 1.9-1.5s-.7-1.45-1.9-1.45h-4.15v2.95Zm0 5.05h4.55c1.35 0 2.1-.6 2.1-1.6s-.75-1.55-2.1-1.55h-4.55v3.15Z"
        fill="url(#eb-metal)"
      />
    </svg>
  );
}

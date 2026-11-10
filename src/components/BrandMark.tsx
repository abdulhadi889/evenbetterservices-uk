type Props = {
  className?: string;
  size?: number;
  variant?: "color" | "mono";
};

/** Globe + orbital lines mark from the official brand package. */
export function BrandMark({ className = "", size = 36, variant = "color" }: Props) {
  const stroke = variant === "mono" ? "#0A2540" : "#20B2AA";
  const navy = "#0A2540";
  const id = variant === "mono" ? "eb-mono" : "eb-color";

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
        <linearGradient id={`${id}-fill`} x1="8" y1="6" x2="56" y2="58" gradientUnits="userSpaceOnUse">
          <stop stopColor="#20B2AA" stopOpacity={variant === "mono" ? 0.12 : 0.35} />
          <stop offset="1" stopColor={navy} stopOpacity={variant === "mono" ? 0.2 : 0.9} />
        </linearGradient>
      </defs>
      <circle
        cx="32"
        cy="32"
        r="22"
        fill={`url(#${id}-fill)`}
        stroke={stroke}
        strokeWidth="1.6"
      />
      <ellipse cx="32" cy="32" rx="10" ry="22" stroke={stroke} strokeWidth="1.2" opacity="0.8" />
      <ellipse cx="32" cy="32" rx="22" ry="8.5" stroke={navy} strokeWidth="1.3" opacity="0.75" />
      <ellipse
        cx="32"
        cy="32"
        rx="28"
        ry="11"
        stroke={stroke}
        strokeWidth="1.5"
        opacity="0.9"
        transform="rotate(-28 32 32)"
      />
      <ellipse
        cx="32"
        cy="32"
        rx="24"
        ry="9"
        stroke={variant === "mono" ? navy : "#26C6C6"}
        strokeWidth="1.1"
        opacity="0.55"
        transform="rotate(40 32 32)"
      />
    </svg>
  );
}

type WordmarkProps = {
  className?: string;
  compact?: boolean;
  /** Use on dark backgrounds such as the footer. */
  onDark?: boolean;
};

export function BrandWordmark({
  className = "",
  compact = false,
  onDark = false,
}: WordmarkProps) {
  return (
    <span className={`inline-flex items-center gap-2.5 ${className}`.trim()}>
      <BrandMark size={compact ? 30 : 36} />
      <span className="leading-tight">
        <span className="block text-[15px] font-bold text-teal sm:text-base">Even Better</span>
        <span
          className={`block text-[15px] font-bold sm:text-base ${onDark ? "text-white" : "text-navy"}`}
        >
          Services
        </span>
      </span>
    </span>
  );
}

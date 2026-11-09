import type { Service } from "@/content/services";

/** Distinct geometric logos per service — refined line marks. */
export function ServiceIcon({
  slug,
  className = "h-5 w-5",
  color = "currentColor",
}: {
  slug: Service["slug"] | string;
  className?: string;
  color?: string;
}) {
  const common = {
    className,
    viewBox: "0 0 24 24",
    fill: "none",
    stroke: color,
    strokeWidth: 1.5,
    strokeLinecap: "round" as const,
    strokeLinejoin: "round" as const,
    "aria-hidden": true as const,
  };

  switch (slug) {
    case "ai-automation-services":
      return (
        <svg {...common}>
          <path d="M5 12h3.2l1.6-5 3.4 10 1.8-5H19" />
          <circle cx="5" cy="12" r="1.1" fill={color} stroke="none" />
          <circle cx="19" cy="12" r="1.1" fill={color} stroke="none" />
        </svg>
      );
    case "computer-vision":
      return (
        <svg {...common}>
          <path d="M2.5 12s3.2-5.5 9.5-5.5S21.5 12 21.5 12s-3.2 5.5-9.5 5.5S2.5 12 2.5 12Z" />
          <circle cx="12" cy="12" r="2.6" />
          <circle cx="12" cy="12" r="0.9" fill={color} stroke="none" />
        </svg>
      );
    case "ai-ml-development":
      return (
        <svg {...common}>
          <circle cx="6" cy="7.5" r="2" />
          <circle cx="18" cy="7.5" r="2" />
          <circle cx="12" cy="16.5" r="2" />
          <path d="M7.8 8.6 10.6 15M16.2 8.6 13.4 15M8 7.5h8" />
        </svg>
      );
    case "web-mobile-app-development":
      return (
        <svg {...common}>
          <rect x="7" y="2.5" width="10" height="19" rx="2.2" />
          <path d="M10.5 18.5h3" />
          <path d="M9 5.5h6" opacity="0.5" />
        </svg>
      );
    case "iot-product-development":
      return (
        <svg {...common}>
          <rect x="8.5" y="8.5" width="7" height="7" rx="1.4" />
          <path d="M12 3.5v3M12 17.5v3M3.5 12h3M17.5 12h3" />
          <path d="M6.2 6.2 8.2 8.2M15.8 15.8l2 2M17.8 6.2 15.8 8.2M8.2 15.8l-2 2" />
        </svg>
      );
    case "shopify-development":
      return (
        <svg {...common}>
          <path d="M7 8.5h10l-1.1 11.2a1.5 1.5 0 0 1-1.5 1.3H9.6a1.5 1.5 0 0 1-1.5-1.3L7 8.5Z" />
          <path d="M9.5 8.5V7a2.5 2.5 0 0 1 5 0v1.5" />
        </svg>
      );
    case "ai-agent-development":
      return (
        <svg {...common}>
          <rect x="6.5" y="8" width="11" height="10" rx="2.2" />
          <path d="M12 4.5v2.5M9.5 12.2h.01M14.5 12.2h.01M10 15.2h4" />
          <path d="M9 8V6.8a3 3 0 0 1 6 0V8" opacity="0.4" />
        </svg>
      );
    case "iot-dashboard-development":
      return (
        <svg {...common}>
          <rect x="3" y="4.5" width="18" height="13.5" rx="2" />
          <path d="M7 14.5V10M12 14.5V8.5M17 14.5v-3.5M8 20h8" />
        </svg>
      );
    case "edge-ai-development":
      return (
        <svg {...common}>
          <path d="M12 3.2 4.5 7v10l7.5 3.8L19.5 17V7L12 3.2Z" />
          <path d="M12 12v8.6M4.5 7l7.5 5 7.5-5" />
        </svg>
      );
    case "firmware-development":
      return (
        <svg {...common}>
          <rect x="7" y="7" width="10" height="10" rx="1.2" />
          <path d="M10 3.5v2.5M14 3.5v2.5M10 18v2.5M14 18v2.5M3.5 10h2.5M3.5 14h2.5M18 10h2.5M18 14h2.5" />
          <path d="M10.5 12h3" />
        </svg>
      );
    default:
      return (
        <svg {...common}>
          <circle cx="12" cy="12" r="6.5" />
        </svg>
      );
  }
}

/** Framed logo plate used in cards / catalogue. */
export function ServiceLogo({
  slug,
  accent,
  size = "md",
}: {
  slug: string;
  accent: string;
  size?: "sm" | "md" | "lg";
}) {
  const box =
    size === "lg" ? "h-12 w-12" : size === "sm" ? "h-8 w-8" : "h-10 w-10";
  const icon = size === "lg" ? "h-6 w-6" : size === "sm" ? "h-4 w-4" : "h-5 w-5";
  return (
    <span
      className={`icon-plate inline-flex ${box} shrink-0 items-center justify-center rounded-xl border border-white/[0.08]`}
      style={{ color: accent }}
      aria-hidden
    >
      <ServiceIcon slug={slug} className={icon} color="currentColor" />
    </span>
  );
}

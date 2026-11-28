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
    case "ai-solutions":
      return (
        <svg {...common}>
          <path d="M12 3.5v3M12 17.5v3M3.5 12h3M17.5 12h3" />
          <circle cx="12" cy="12" r="4.2" />
          <path d="M7.2 7.2 9 9M16.8 7.2 15 9M7.2 16.8 9 15M16.8 16.8 15 15" />
        </svg>
      );
    case "machine-learning":
      return (
        <svg {...common}>
          <circle cx="6.5" cy="7" r="1.6" />
          <circle cx="17.5" cy="7" r="1.6" />
          <circle cx="12" cy="17" r="1.6" />
          <path d="M7.8 8.2 10.8 15.2M16.2 8.2 13.2 15.2M8.2 7h7.6" />
        </svg>
      );
    case "computer-vision":
      return (
        <svg {...common}>
          <path d="M3.5 12s3.2-5.5 8.5-5.5S20.5 12 20.5 12 17.3 17.5 12 17.5 3.5 12 3.5 12Z" />
          <circle cx="12" cy="12" r="2.6" />
        </svg>
      );
    case "embedded-systems":
      return (
        <svg {...common}>
          <rect x="7" y="7" width="10" height="10" rx="1.5" />
          <path d="M12 4.5v2.5M12 17v2.5M4.5 12h2.5M17 12h2.5" />
          <path d="M7.5 9.5h9M7.5 12h9M7.5 14.5h9" />
        </svg>
      );
    case "software-development":
      return (
        <svg {...common}>
          <path d="M8 8.5 4.5 12 8 15.5" />
          <path d="M16 8.5 19.5 12 16 15.5" />
          <path d="M13.2 7.5 10.8 16.5" />
        </svg>
      );
    case "web-apps":
      return (
        <svg {...common}>
          <rect x="3.5" y="5.5" width="17" height="13" rx="2" />
          <path d="M3.5 9h17" />
          <circle cx="6.2" cy="7.2" r="0.7" fill={color} stroke="none" />
          <circle cx="8.4" cy="7.2" r="0.7" fill={color} stroke="none" />
        </svg>
      );
    case "mobile-apps":
      return (
        <svg {...common}>
          <rect x="8" y="3.5" width="8" height="17" rx="2" />
          <path d="M11 17.5h2" />
        </svg>
      );
    case "cloud-devops":
      return (
        <svg {...common}>
          <path d="M8 16.5h9.2a3.3 3.3 0 0 0 .4-6.6 4.4 4.4 0 0 0-8.4-1.3A3.6 3.6 0 0 0 8 16.5Z" />
        </svg>
      );
    case "training":
      return (
        <svg {...common}>
          <path d="M4 19.5V6.8L12 4l8 2.8v12.7" />
          <path d="M12 4v15.5" />
          <path d="M4 10.5c2.5 1 5.5 1 8 0s5.5-1 8 0" />
        </svg>
      );
    case "business-development":
      return (
        <svg {...common}>
          <path d="M4 18h16" />
          <path d="M6.5 18V11.5M12 18V7M17.5 18v-5.5" />
          <path d="M5 9.5 12 4.5l7 5" />
        </svg>
      );
    case "holidays":
      return (
        <svg {...common}>
          <path d="M3.5 16.5 12 5.5l8.5 11" />
          <path d="M12 5.5v13" />
          <path d="M7 12.5h10" />
        </svg>
      );
    case "care-homes":
      return (
        <svg {...common}>
          <path d="M4 11.5 12 5l8 6.5" />
          <path d="M6.5 10.5V19h11v-8.5" />
          <path d="M10 19v-5h4v5" />
        </svg>
      );
    case "business-products":
      return (
        <svg {...common}>
          <path d="M4.5 8.5 12 4.5l7.5 4v9L12 21.5 4.5 17.5v-9Z" />
          <path d="M12 12.5v9M4.5 8.5 12 12.5 19.5 8.5" />
        </svg>
      );
    case "business-services":
      return (
        <svg {...common}>
          <circle cx="8" cy="10" r="2.4" />
          <circle cx="16" cy="10" r="2.4" />
          <path d="M4.5 18.5c.8-2.4 2.6-3.6 5.5-3.6.8 0 1.5.1 2.1.3" />
          <path d="M12 15.2c.6-.2 1.3-.3 2.1-.3 2.9 0 4.7 1.2 5.5 3.6" />
        </svg>
      );
    case "agency":
      return (
        <svg {...common}>
          <circle cx="9" cy="8.5" r="2.3" />
          <circle cx="16" cy="9.5" r="2" />
          <path d="M4.5 18.5c.7-2.6 2.5-4 5.3-4s4.6 1.4 5.3 4" />
          <path d="M14.2 14.8c1.3-.5 2.7-.6 4.3.1 1.4.6 2.4 1.8 2.7 3.6" />
        </svg>
      );
    case "products":
      return (
        <svg {...common}>
          <path d="M6 8.5h12l-1 11.2a1.4 1.4 0 0 1-1.4 1.3H8.4a1.4 1.4 0 0 1-1.4-1.3L6 8.5Z" />
          <path d="M9 8.5V7a3 3 0 0 1 6 0v1.5" />
        </svg>
      );
    case "utilities":
      return (
        <svg {...common}>
          <path d="M13 3.5 7.5 13h4.2L11 20.5 16.5 11h-4.1L13 3.5Z" />
        </svg>
      );
    default:
      return (
        <svg {...common}>
          <circle cx="12" cy="12" r="6.5" />
          <ellipse cx="12" cy="12" rx="6.5" ry="2.8" />
          <path d="M12 5.5v13" />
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
      className={`inline-flex ${box} shrink-0 items-center justify-center rounded-xl border border-line bg-white`}
      style={{ color: accent, boxShadow: `inset 0 0 0 6px ${accent}22` }}
      aria-hidden
    >
      <ServiceIcon slug={slug} className={icon} color="currentColor" />
    </span>
  );
}

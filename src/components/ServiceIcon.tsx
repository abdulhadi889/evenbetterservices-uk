import type { Service } from "@/content/services";

/** Minimal geometric marks — one silhouette per service family. */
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
    strokeWidth: 1.6,
    strokeLinecap: "round" as const,
    strokeLinejoin: "round" as const,
    "aria-hidden": true as const,
  };

  switch (slug) {
    case "ai-automation-services":
      return (
        <svg {...common}>
          <path d="M4 12h4l2-6 4 12 2-6h4" />
        </svg>
      );
    case "computer-vision":
      return (
        <svg {...common}>
          <circle cx="12" cy="12" r="3" />
          <path d="M2 12s3.5-6 10-6 10 6 10 6-3.5 6-10 6S2 12 2 12Z" />
        </svg>
      );
    case "ai-ml-development":
      return (
        <svg {...common}>
          <circle cx="6" cy="8" r="2" />
          <circle cx="18" cy="8" r="2" />
          <circle cx="12" cy="16" r="2" />
          <path d="M8 8h8M7.5 9.5 11 15M16.5 9.5 13 15" />
        </svg>
      );
    case "web-mobile-app-development":
      return (
        <svg {...common}>
          <rect x="5" y="3" width="14" height="18" rx="2" />
          <path d="M9 18h6" />
        </svg>
      );
    case "iot-product-development":
      return (
        <svg {...common}>
          <rect x="8" y="8" width="8" height="8" rx="1.5" />
          <path d="M12 3v3M12 18v3M3 12h3M18 12h3" />
        </svg>
      );
    case "shopify-development":
      return (
        <svg {...common}>
          <path d="M6 8h12l-1 12H7L6 8Z" />
          <path d="M9 8V7a3 3 0 0 1 6 0v1" />
        </svg>
      );
    case "ai-agent-development":
      return (
        <svg {...common}>
          <rect x="7" y="8" width="10" height="9" rx="2" />
          <path d="M12 5v3M9 12h.01M15 12h.01M10 15h4" />
        </svg>
      );
    case "iot-dashboard-development":
      return (
        <svg {...common}>
          <rect x="3" y="4" width="18" height="14" rx="2" />
          <path d="M7 14V10M12 14V8M17 14v-3" />
        </svg>
      );
    case "edge-ai-development":
      return (
        <svg {...common}>
          <path d="M12 3 4 7v10l8 4 8-4V7l-8-4Z" />
          <path d="M12 12v9M4 7l8 5 8-5" />
        </svg>
      );
    case "firmware-development":
      return (
        <svg {...common}>
          <rect x="6" y="6" width="12" height="12" rx="1" />
          <path d="M9 3v3M15 3v3M9 18v3M15 18v3M3 9h3M3 15h3M18 9h3M18 15h3" />
        </svg>
      );
    default:
      return (
        <svg {...common}>
          <circle cx="12" cy="12" r="7" />
        </svg>
      );
  }
}

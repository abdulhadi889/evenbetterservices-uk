import Link from "next/link";
import { christmasPromo } from "@/content/offers";

/** Seasonal offer strip shown under the header on every page. */
export function PromoBar() {
  if (!christmasPromo.active) return null;

  return (
    <div className="promo-strip">
      <div className="promo-strip-inner">
        <p className="promo-strip-copy">
          <svg
            className="promo-strip-gift h-5 w-5"
            viewBox="0 0 24 24"
            fill="none"
            stroke="currentColor"
            strokeWidth="1.7"
            strokeLinecap="round"
            strokeLinejoin="round"
            aria-hidden
          >
            <rect x="3.5" y="8.5" width="17" height="4" rx="1" />
            <path d="M5 12.5v7a1 1 0 0 0 1 1h12a1 1 0 0 0 1-1v-7M12 8.5v12" />
            <path d="M12 8.5S10.8 4 8.3 4a2.2 2.2 0 0 0 0 4.5H12ZM12 8.5S13.2 4 15.7 4a2.2 2.2 0 0 1 0 4.5H12Z" />
          </svg>
          <span className="promo-strip-title">{christmasPromo.title}</span>
          <span className="promo-strip-sep text-white/50" aria-hidden>
            ·
          </span>
          <span>
            Save {christmasPromo.discount.replace(" off", "")}
            <span className="promo-strip-detail"> on AI &amp; digital services</span>
          </span>
        </p>
        <Link href={christmasPromo.href} className="promo-strip-cta">
          Claim offer
          <span aria-hidden>→</span>
        </Link>
      </div>
    </div>
  );
}

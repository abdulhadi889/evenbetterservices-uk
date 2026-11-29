import Link from "next/link";
import { ChristmasCountdown } from "@/components/ChristmasCountdown";
import { christmasPromo } from "@/content/offers";

/** Festive offer banner under the header on every page, with a live countdown. */
export function PromoBar() {
  if (!christmasPromo.active) return null;

  return (
    <div className="xmas-bar">
      <div className="xmas-snow" aria-hidden>
        {Array.from({ length: 18 }, (_, flake) => (
          <i key={flake} />
        ))}
      </div>
      <span className="xmas-lights" aria-hidden />

      <div className="shell xmas-bar-inner">
        <div className="xmas-bar-lead">
          <span className="xmas-bar-icon" aria-hidden>
            <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round">
              <rect x="3.5" y="8.5" width="17" height="4" rx="1" />
              <path d="M5 12.5v7a1 1 0 0 0 1 1h12a1 1 0 0 0 1-1v-7M12 8.5v12" />
              <path d="M12 8.5S10.8 4 8.3 4a2.2 2.2 0 0 0 0 4.5H12ZM12 8.5S13.2 4 15.7 4a2.2 2.2 0 0 1 0 4.5H12Z" />
            </svg>
          </span>
          <div className="min-w-0">
            <p className="xmas-bar-kicker">
              {christmasPromo.title}
              <span className="xmas-bar-badge">{christmasPromo.discount}</span>
            </p>
            <p className="xmas-bar-msg">
              Save 10% on AI &amp; digital services
              <span className="xmas-bar-detail"> — enquire before Christmas Day</span>
            </p>
          </div>
        </div>

        <div className="xmas-bar-right">
          <ChristmasCountdown endsAt={christmasPromo.endsAt} />
          <Link href={christmasPromo.href} className="xmas-bar-cta">
            Claim offer
            <span aria-hidden>→</span>
          </Link>
        </div>
      </div>
    </div>
  );
}

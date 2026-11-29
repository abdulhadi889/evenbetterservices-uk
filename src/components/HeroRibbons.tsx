/**
 * Teal and violet light ribbons on midnight navy — the brand's hero artwork.
 * Drawn as SVG so it stays sharp at every screen size and costs no image download.
 */
export function HeroRibbons() {
  return (
    <div className="ribbons" aria-hidden>
      <svg viewBox="0 0 1600 900" preserveAspectRatio="xMidYMid slice">
        <defs>
          <filter id="rb-soft" filterUnits="userSpaceOnUse" x="-400" y="-400" width="2400" height="1700">
            <feGaussianBlur stdDeviation="7" />
          </filter>
          <filter id="rb-wide" filterUnits="userSpaceOnUse" x="-400" y="-400" width="2400" height="1700">
            <feGaussianBlur stdDeviation="26" />
          </filter>
          <filter id="rb-haze" filterUnits="userSpaceOnUse" x="-400" y="-400" width="2400" height="1700">
            <feGaussianBlur stdDeviation="70" />
          </filter>

          <linearGradient id="rb-main" x1="0" y1="0" x2="1600" y2="0" gradientUnits="userSpaceOnUse">
            <stop offset="0" stopColor="#19e3c4" />
            <stop offset="0.35" stopColor="#22d3ee" />
            <stop offset="0.55" stopColor="#3b82f6" />
            <stop offset="0.78" stopColor="#22d3ee" />
            <stop offset="1" stopColor="#19e3c4" />
          </linearGradient>
          <linearGradient id="rb-upper" x1="0" y1="460" x2="580" y2="160" gradientUnits="userSpaceOnUse">
            <stop offset="0" stopColor="#19e3c4" />
            <stop offset="0.7" stopColor="#19e3c4" stopOpacity="0.8" />
            <stop offset="1" stopColor="#19e3c4" stopOpacity="0" />
          </linearGradient>
          <linearGradient id="rb-violet" x1="1280" y1="570" x2="1640" y2="300" gradientUnits="userSpaceOnUse">
            <stop offset="0" stopColor="#f0abfc" />
            <stop offset="0.35" stopColor="#c084fc" />
            <stop offset="1" stopColor="#a855f7" />
          </linearGradient>
          <linearGradient id="rb-violet-sheet" x1="1450" y1="360" x2="1450" y2="560" gradientUnits="userSpaceOnUse">
            <stop offset="0" stopColor="#a855f7" stopOpacity="0.55" />
            <stop offset="1" stopColor="#7c3aed" stopOpacity="0" />
          </linearGradient>
          <linearGradient id="rb-teal-sheet" x1="0" y1="300" x2="300" y2="600" gradientUnits="userSpaceOnUse">
            <stop offset="0" stopColor="#19e3c4" stopOpacity="0.45" />
            <stop offset="1" stopColor="#0ea89a" stopOpacity="0" />
          </linearGradient>
        </defs>

        <g className="ribbons-drift">
          {/* Ambient haze */}
          <g className="ribbons-glow" filter="url(#rb-haze)">
            <ellipse cx="170" cy="250" rx="230" ry="170" fill="#19e3c4" opacity="0.28" />
            <ellipse cx="1500" cy="330" rx="240" ry="170" fill="#a855f7" opacity="0.32" />
            <ellipse cx="430" cy="640" rx="260" ry="110" fill="#6d28d9" opacity="0.22" />
            <ellipse cx="1150" cy="640" rx="260" ry="110" fill="#4c1d95" opacity="0.25" />
          </g>

          {/* Teal sheet, upper left */}
          <path
            d="M -60 500 C 40 340 260 250 570 165 C 300 250 120 305 78 352 C 58 430 40 520 -60 640 Z"
            fill="url(#rb-teal-sheet)"
            filter="url(#rb-soft)"
          />

          {/* Violet sheet, right */}
          <path
            d="M 1290 566 C 1400 470 1500 385 1660 312 L 1660 488 C 1540 455 1420 478 1290 566 Z"
            fill="url(#rb-violet-sheet)"
          />

          {/* Wide glows */}
          <g filter="url(#rb-wide)" opacity="0.75">
            <path d="M -30 470 C 60 335 255 262 570 168" stroke="#19e3c4" strokeWidth="34" fill="none" />
            <path
              d="M 76 350 C 70 470 200 590 420 660 C 600 716 760 736 900 736 C 1150 734 1420 662 1660 515"
              stroke="url(#rb-main)"
              strokeWidth="30"
              fill="none"
            />
            <path d="M 1290 566 C 1400 470 1500 385 1660 312" stroke="#a855f7" strokeWidth="34" fill="none" />
          </g>

          {/* Tight glows */}
          <g filter="url(#rb-soft)" opacity="0.9">
            <path d="M -30 470 C 60 335 255 262 570 168" stroke="url(#rb-upper)" strokeWidth="9" fill="none" />
            <path
              d="M 76 350 C 70 470 200 590 420 660 C 600 716 760 736 900 736 C 1150 734 1420 662 1660 515"
              stroke="url(#rb-main)"
              strokeWidth="8"
              fill="none"
            />
            <path d="M 1290 566 C 1400 470 1500 385 1660 312" stroke="url(#rb-violet)" strokeWidth="9" fill="none" />
            <path d="M 1300 560 C 1430 482 1540 466 1660 492" stroke="#22d3ee" strokeWidth="6" fill="none" opacity="0.7" />
          </g>

          {/* Bright cores */}
          <g fill="none" strokeLinecap="round">
            <path d="M -30 470 C 60 335 255 262 570 168" stroke="url(#rb-upper)" strokeWidth="2.4" />
            <path
              d="M 76 350 C 70 470 200 590 420 660 C 600 716 760 736 900 736 C 1150 734 1420 662 1660 515"
              stroke="url(#rb-main)"
              strokeWidth="2.2"
            />
            <path d="M 1290 566 C 1400 470 1500 385 1660 312" stroke="#f5d0fe" strokeWidth="2.2" opacity="0.95" />
            <path d="M 1300 560 C 1430 482 1540 466 1660 492" stroke="#67e8f9" strokeWidth="1.4" opacity="0.8" />
          </g>
        </g>
      </svg>
      <div className="ribbons-shade" />
    </div>
  );
}

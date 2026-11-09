import Link from "next/link";
import { BrandMark } from "@/components/BrandMark";
import { nav, site } from "@/content/site";

export function SiteFooter() {
  return (
    <footer className="border-t border-white/[0.07] bg-ink text-ink-text">
      <div className="mx-auto grid max-w-6xl gap-10 px-5 py-14 sm:px-8 md:grid-cols-[1.2fr_1fr_1fr]">
        <div>
          <p className="inline-flex items-center gap-2.5 font-[family-name:var(--font-display)] text-xl font-bold">
            <BrandMark size={26} />
            {site.name}
          </p>
          <p className="mt-3 max-w-sm text-sm leading-relaxed text-muted">
            {site.tagline}
          </p>
          <a
            href={`mailto:${site.email}`}
            className="mt-5 inline-block text-sm font-semibold text-metal hover:text-metal-soft"
          >
            {site.email}
          </a>
        </div>

        <div>
          <p className="text-xs font-semibold uppercase tracking-[0.18em] text-white/45">
            Explore
          </p>
          <ul className="mt-4 space-y-2 text-sm text-white/75">
            {nav.map((item) => (
              <li key={item.href}>
                <Link href={item.href} className="hover:text-white">
                  {item.label}
                </Link>
              </li>
            ))}
          </ul>
        </div>

        <div>
          <p className="text-xs font-semibold uppercase tracking-[0.18em] text-white/45">
            Legal
          </p>
          <ul className="mt-4 space-y-2 text-sm text-white/75">
            <li>
              <Link href="/privacy" className="hover:text-white">
                Privacy
              </Link>
            </li>
            <li>
              <Link href="/terms" className="hover:text-white">
                Terms
              </Link>
            </li>
            <li>
              <a href={site.sister.href} className="hover:text-white">
                {site.sister.label}
              </a>
            </li>
          </ul>
        </div>
      </div>
      <div className="border-t border-white/10">
        <div className="mx-auto flex max-w-6xl flex-col gap-2 px-5 py-5 text-xs text-white/45 sm:flex-row sm:items-center sm:justify-between sm:px-8">
          <p>© 2026 {site.name}. All rights reserved.</p>
          <p>{site.location}</p>
        </div>
      </div>
    </footer>
  );
}

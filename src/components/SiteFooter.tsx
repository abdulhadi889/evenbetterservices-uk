import Link from "next/link";
import { BrandMark } from "@/components/BrandMark";
import { Button } from "@/components/Button";
import { nav, site } from "@/content/site";

export function SiteFooter() {
  return (
    <footer className="border-t border-white/[0.07] bg-ink text-ink-text">
      <div className="mx-auto grid max-w-6xl gap-10 px-5 py-14 sm:px-8 lg:grid-cols-[1.3fr_1fr_1fr_auto]">
        <div>
          <p className="inline-flex items-center gap-2.5 font-[family-name:var(--font-display)] text-2xl tracking-tight">
            <BrandMark size={26} />
            {site.name}
          </p>
          <p className="mt-3 max-w-sm text-sm font-light leading-relaxed text-muted">
            {site.tagline}
          </p>
          <div className="mt-6">
            <Button href="/contact">Talk to us</Button>
          </div>
        </div>

        <div>
          <p className="font-[family-name:var(--font-mono)] text-[11px] font-medium uppercase tracking-[0.18em] text-muted">
            Explore
          </p>
          <ul className="mt-4 space-y-2 text-sm text-muted">
            {nav.map((item) => (
              <li key={item.href}>
                <Link href={item.href} className="transition hover:text-ink-text">
                  {item.label}
                </Link>
              </li>
            ))}
          </ul>
        </div>

        <div>
          <p className="font-[family-name:var(--font-mono)] text-[11px] font-medium uppercase tracking-[0.18em] text-muted">
            Legal
          </p>
          <ul className="mt-4 space-y-2 text-sm text-muted">
            <li>
              <Link href="/privacy" className="transition hover:text-ink-text">
                Privacy
              </Link>
            </li>
            <li>
              <Link href="/terms" className="transition hover:text-ink-text">
                Terms
              </Link>
            </li>
            <li>
              <a href={site.sister.href} className="transition hover:text-ink-text">
                {site.sister.label}
              </a>
            </li>
          </ul>
        </div>

        <div>
          <p className="font-[family-name:var(--font-mono)] text-[11px] font-medium uppercase tracking-[0.18em] text-muted">
            Contact
          </p>
          <a
            href={`mailto:${site.email}`}
            className="mt-4 inline-block text-sm font-medium text-metal hover:text-metal-soft"
          >
            {site.email}
          </a>
          <a
            href={site.phoneHref}
            className="mt-2 block text-sm font-medium text-metal hover:text-metal-soft"
          >
            {site.phone}
          </a>
          <p className="mt-2 text-sm font-light text-muted">{site.location}</p>
          <ul className="mt-4 flex flex-wrap gap-3 text-sm text-muted">
            <li>
              <a href={site.social.facebook} className="hover:text-ink-text">
                Facebook
              </a>
            </li>
            <li>
              <a href={site.social.instagram} className="hover:text-ink-text">
                Instagram
              </a>
            </li>
            <li>
              <a href={site.social.linkedin} className="hover:text-ink-text">
                LinkedIn
              </a>
            </li>
          </ul>
        </div>
      </div>
      <div className="border-t border-white/[0.06]">
        <div className="mx-auto flex max-w-6xl flex-col gap-2 px-5 py-5 text-xs text-muted sm:flex-row sm:items-center sm:justify-between sm:px-8">
          <p>© 2026 Even Better Services | All rights reserved</p>
          <p className="font-[family-name:var(--font-mono)] tracking-wide">
            Privacy · Terms · Sitemap
          </p>
        </div>
      </div>
    </footer>
  );
}

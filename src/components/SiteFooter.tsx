import Link from "next/link";
import { BrandWordmark } from "@/components/BrandMark";
import { nav, site } from "@/content/site";

export function SiteFooter() {
  return (
    <footer className="border-t border-line bg-navy text-white">
      <div className="mx-auto flex max-w-6xl flex-col gap-8 px-5 py-12 sm:px-8 lg:flex-row lg:items-start lg:justify-between">
        <div>
          <BrandWordmark onDark />
          <p className="mt-4 max-w-sm text-sm text-white/75">{site.tagline}</p>
        </div>

        <div className="grid gap-8 sm:grid-cols-3">
          <div>
            <p className="text-xs font-semibold uppercase tracking-[0.14em] text-teal">Explore</p>
            <ul className="mt-3 space-y-2 text-sm text-white/80">
              {nav.map((item) => (
                <li key={item.href}>
                  <Link href={item.href} className="hover:text-teal">
                    {item.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>
          <div>
            <p className="text-xs font-semibold uppercase tracking-[0.14em] text-teal">Legal</p>
            <ul className="mt-3 space-y-2 text-sm text-white/80">
              <li>
                <Link href="/privacy" className="hover:text-teal">
                  Privacy Policy
                </Link>
              </li>
              <li>
                <Link href="/terms" className="hover:text-teal">
                  Terms &amp; Conditions
                </Link>
              </li>
              <li>
                <Link href="/sitemap" className="hover:text-teal">
                  Sitemap
                </Link>
              </li>
            </ul>
          </div>
          <div>
            <p className="text-xs font-semibold uppercase tracking-[0.14em] text-teal">Social</p>
            <ul className="mt-3 space-y-2 text-sm text-white/80">
              <li>
                <a href={site.social.facebook} className="hover:text-teal" rel="noopener noreferrer">
                  Facebook
                </a>
              </li>
              <li>
                <a href={site.social.instagram} className="hover:text-teal" rel="noopener noreferrer">
                  Instagram
                </a>
              </li>
              <li>
                <a href={site.social.linkedin} className="hover:text-teal" rel="noopener noreferrer">
                  LinkedIn
                </a>
              </li>
            </ul>
          </div>
        </div>
      </div>

      <div className="border-t border-white/10">
        <div className="mx-auto flex max-w-6xl flex-col gap-2 px-5 py-5 text-xs text-white/65 sm:flex-row sm:items-center sm:justify-between sm:px-8">
          <p>
            © 2026 Even Better Services | All rights reserved
          </p>
          <p>
            <a href={`mailto:${site.email}`} className="hover:text-teal">
              {site.email}
            </a>
            {" · "}
            <a href={site.phoneHref} className="hover:text-teal">
              {site.phone}
            </a>
          </p>
        </div>
      </div>
    </footer>
  );
}

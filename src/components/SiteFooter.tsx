import Link from "next/link";
import { BrandLockup } from "@/components/BrandLockup";
import { businesses } from "@/content/businesses";
import { site } from "@/content/site";

const explore = [
  { href: "/services", label: "Services" },
  { href: "/ai-services", label: "AI services" },
  { href: "/digital-products", label: "Digital products" },
  { href: "/pricing", label: "Pricing" },
  { href: "/about", label: "About" },
  { href: "/faqs", label: "FAQs" },
  { href: "/blog", label: "Journal" },
  { href: "/contact", label: "Contact" },
];

const legal = [
  { href: "/privacy", label: "Privacy Policy" },
  { href: "/terms", label: "Terms & Conditions" },
  { href: "/sitemap", label: "Sitemap" },
];

const social = [
  { href: site.social.facebook, label: "Facebook" },
  { href: site.social.instagram, label: "Instagram" },
  { href: site.social.linkedin, label: "LinkedIn" },
];

export function SiteFooter() {
  return (
    <footer className="site-footer">
      <div className="shell pt-16">
        <div className="grid gap-12 lg:grid-cols-[1.3fr_0.8fr_1fr_1fr]">
          <div>
            <BrandLockup size={44} />
            <p className="mt-5 max-w-xs text-sm leading-relaxed text-muted">
              Software, AI and trusted everyday support — based in Greater Manchester, serving the whole UK.
            </p>
            <a href={`mailto:${site.email}`} className="link mt-6 inline-block text-sm font-semibold">
              {site.email}
            </a>
            <br />
            <a href={site.phoneHref} className="link mt-2 inline-block text-sm font-semibold">
              {site.phone}
            </a>
            <ul className="mt-6 flex flex-wrap gap-2">
              {social.map((item) => (
                <li key={item.label}>
                  <a
                    href={item.href}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex rounded-full border border-line px-3.5 py-1.5 text-xs font-semibold text-soft transition hover:border-teal/60 hover:text-white"
                  >
                    {item.label}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <p className="text-xs font-bold uppercase tracking-[0.18em] text-teal">Explore</p>
            <ul className="mt-5 space-y-3">
              {explore.map((item) => (
                <li key={item.href}>
                  <Link href={item.href} className="footer-link">
                    {item.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <p className="text-xs font-bold uppercase tracking-[0.18em] text-teal">Our businesses</p>
            <ul className="mt-5 space-y-3">
              {businesses.map((business) => (
                <li key={business.code}>
                  {business.external ? (
                    <a href={business.href} target="_blank" rel="noopener noreferrer" className="footer-link">
                      {business.name} ↗
                    </a>
                  ) : (
                    <Link href={business.href} className="footer-link">
                      {business.name}
                    </Link>
                  )}
                </li>
              ))}
            </ul>
          </div>

          <div>
            <p className="text-xs font-bold uppercase tracking-[0.18em] text-teal">Legal</p>
            <ul className="mt-5 space-y-3">
              {legal.map((item) => (
                <li key={item.href}>
                  <Link href={item.href} className="footer-link">
                    {item.label}
                  </Link>
                </li>
              ))}
              <li>
                <a href={site.studio.href} target="_blank" rel="noopener noreferrer" className="footer-link">
                  Studio site ↗
                </a>
              </li>
              <li>
                <a href={site.sister.href} target="_blank" rel="noopener noreferrer" className="footer-link">
                  {site.sister.label} ↗
                </a>
              </li>
            </ul>
          </div>
        </div>

        <div className="divider mt-14" />
        <div className="flex flex-col gap-2 py-7 text-xs text-muted sm:flex-row sm:items-center sm:justify-between">
          <p>© 2026 Even Better Services. All rights reserved.</p>
          <p>Greater Manchester · United Kingdom</p>
        </div>
      </div>
    </footer>
  );
}

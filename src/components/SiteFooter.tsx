import Link from "next/link";
import { BrandLockup } from "@/components/BrandLockup";
import { getServiceHref, isExternalService, services } from "@/content/services";
import { site } from "@/content/site";

const explore = [
  { href: "/services", label: "Services" },
  { href: "/ai-services", label: "AI services" },
  { href: "/digital-products", label: "Digital products" },
  { href: site.studio.href, label: "Studio site", external: true },
  { href: "/about", label: "About" },
  { href: "/contact", label: "Contact" },
];

const legal = [
  { href: "/privacy", label: "Privacy Policy" },
  { href: "/terms", label: "Terms & Conditions" },
  { href: "/sitemap", label: "Sitemap" },
];

const legal = [
  { href: "/privacy", label: "Privacy" },
  { href: "/terms", label: "Terms" },
];

export function SiteFooter() {
  return (
    <footer className="site-footer">
      <div className="site-footer-glow" aria-hidden />
      <div className="relative mx-auto max-w-6xl px-5 pt-14 sm:px-8">
        <div className="site-footer-banner">
          <div>
            <p className="text-xs font-semibold uppercase tracking-[0.18em] text-[#ffb070]">Next step</p>
            <h2 className="display mt-3 text-3xl text-white sm:text-4xl">Ready to talk?</h2>
            <p className="mt-3 max-w-md text-sm leading-relaxed text-white/65">
              Software, products or everyday support — send a message and we will guide you from there.
            </p>
          </div>
          <Link href="/contact" className="btn-brand rounded-full px-5 py-3 text-sm font-semibold">
            Get in touch
          </Link>
        </div>

        <div className="mt-12 grid gap-10 border-t border-white/10 pt-10 md:grid-cols-[1.2fr_0.8fr_0.8fr_0.9fr]">
          <div>
            <BrandLockup size={36} tone="dark" />
            <p className="mt-4 max-w-xs text-sm leading-relaxed text-white/55">
              AI, software and trusted multi-service support based in Greater Manchester.
            </p>
          </div>
          <div>
            <p className="text-xs font-semibold uppercase tracking-[0.16em] text-white/40">Explore</p>
            <ul className="mt-4 space-y-2.5">
              {explore.map((item) => (
                <li key={item.href}>
                  {"external" in item && item.external ? (
                    <a
                      href={item.href}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="text-sm font-medium text-white/75 transition hover:text-white"
                    >
                      {item.label} ↗
                    </a>
                  ) : (
                    <Link href={item.href} className="text-sm font-medium text-white/75 transition hover:text-white">
                      {item.label}
                    </Link>
                  )}
                </li>
              ))}
            </ul>
          </div>
          <div>
            <p className="text-xs font-semibold uppercase tracking-[0.16em] text-white/40">Legal</p>
            <ul className="mt-4 space-y-2.5">
              {legal.map((item) => (
                <li key={item.href}>
                  <Link href={item.href} className="text-sm font-medium text-white/75 transition hover:text-white">
                    {item.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>
          <div>
            <p className="text-xs font-semibold uppercase tracking-[0.16em] text-white/40">Contact</p>
            <ul className="mt-4 space-y-2.5 text-sm text-white/75">
              <li>{site.location}</li>
              <li>
                <a className="transition hover:text-white" href={`mailto:${site.email}`}>
                  {site.email}
                </a>
              </li>
              <li>
                <a className="transition hover:text-white" href={site.phoneHref}>
                  {site.phone}
                </a>
              </li>
            </ul>
            <ul className="mt-5 flex flex-wrap gap-3">
              {social.map((item) => (
                <li key={item.label}>
                  <a
                    href={item.href}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex rounded-full border border-white/15 px-3 py-1.5 text-xs font-semibold text-white/70 transition hover:border-[#20b2aa]/50 hover:text-white"
                  >
                    {item.label}
                  </a>
                </li>
              ))}
            </ul>
          </div>
        </div>

        <div className="mt-10 flex flex-col gap-2 border-t border-white/10 py-6 text-xs text-white/40 sm:flex-row sm:items-center sm:justify-between">
          <p>© 2026 Even Better Services | All rights reserved</p>
          <p>Greater Manchester · United Kingdom</p>
        </div>
      </div>
    </footer>
  );
}

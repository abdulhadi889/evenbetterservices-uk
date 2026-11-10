import Link from "next/link";
import { BrandLockup } from "@/components/BrandLockup";
import { getServiceHref, isExternalService, services } from "@/content/services";
import { site } from "@/content/site";

const company = [
  { href: "/about", label: "About" },
  { href: "/pricing", label: "Pricing" },
  { href: "/faqs", label: "FAQs" },
  { href: "/blog", label: "Journal" },
  { href: "/contact", label: "Contact" },
  { href: "/sitemap", label: "Sitemap" },
];

const legal = [
  { href: "/privacy", label: "Privacy" },
  { href: "/terms", label: "Terms" },
];

export function SiteFooter() {
  return (
    <footer className="band-navy mt-0">
      <div className="shell grid gap-10 py-14 md:grid-cols-[1.2fr_0.8fr_1fr]">
        <div>
          <BrandLockup tone="onDark" />
          <p className="mt-4 max-w-sm text-sm leading-relaxed text-white/75">{site.description}</p>
          <ul className="mt-5 space-y-2 text-sm">
            <li>{site.location}</li>
            <li>
              <a className="font-semibold text-white hover:text-[#7ee0d6]" href={`mailto:${site.email}`}>
                {site.email}
              </a>
            </li>
            <li>
              <a className="font-semibold text-white hover:text-[#7ee0d6]" href={site.phoneHref}>
                {site.phone}
              </a>
            </li>
          </ul>
        </div>
        <div>
          <p className="text-xs font-bold uppercase tracking-[0.16em] text-[#7ee0d6]">Company</p>
          <ul className="mt-4 space-y-2 text-sm">
            {company.map((item) => (
              <li key={item.href}>
                <Link className="text-white/85 hover:text-white" href={item.href}>
                  {item.label}
                </Link>
              </li>
            ))}
            {legal.map((item) => (
              <li key={item.href}>
                <Link className="text-white/85 hover:text-white" href={item.href}>
                  {item.label}
                </Link>
              </li>
            ))}
          </ul>
        </div>
        <div>
          <p className="text-xs font-bold uppercase tracking-[0.16em] text-[#7ee0d6]">Services</p>
          <ul className="mt-4 space-y-2 text-sm">
            {services.map((service) => (
              <li key={service.slug}>
                {isExternalService(service) ? (
                  <a
                    className="text-white/85 hover:text-white"
                    href={getServiceHref(service)}
                    target="_blank"
                    rel="noopener noreferrer"
                  >
                    {service.name}
                  </a>
                ) : (
                  <Link className="text-white/85 hover:text-white" href={getServiceHref(service)}>
                    {service.name}
                  </Link>
                )}
              </li>
            ))}
          </ul>
        </div>
      </div>
      <div className="border-t border-white/10">
        <div className="shell flex flex-col gap-3 py-5 text-sm text-white/70 sm:flex-row sm:items-center sm:justify-between">
          <p>© 2026 Even Better Services. All rights reserved.</p>
          <ul className="flex gap-4">
            <li>
              <a className="hover:text-white" href={site.social.facebook} target="_blank" rel="noopener noreferrer">
                Facebook
              </a>
            </li>
            <li>
              <a className="hover:text-white" href={site.social.instagram} target="_blank" rel="noopener noreferrer">
                Instagram
              </a>
            </li>
            <li>
              <a className="hover:text-white" href={site.social.linkedin} target="_blank" rel="noopener noreferrer">
                LinkedIn
              </a>
            </li>
            <li>
              <a className="hover:text-white" href={site.sister.href} target="_blank" rel="noopener noreferrer">
                {site.sister.label}
              </a>
            </li>
          </ul>
        </div>
      </div>
    </footer>
  );
}

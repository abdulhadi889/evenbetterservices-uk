import Link from "next/link";
import { BrandLockup } from "@/components/BrandLockup";
import { site } from "@/content/site";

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
    <footer className="border-t border-line bg-white text-[#333333]">
      <div className="mx-auto flex max-w-6xl flex-col gap-8 px-5 py-10 sm:px-8">
        <BrandLockup size={36} />
        <div className="flex flex-col gap-4 text-sm sm:flex-row sm:flex-wrap sm:items-center sm:justify-between">
          <p>© 2026 Even Better Services | All rights reserved</p>
          <ul className="flex flex-wrap gap-x-4 gap-y-2">
            {legal.map((item) => (
              <li key={item.href}>
                <Link href={item.href} className="font-semibold text-[#0A2540] hover:text-[#20B2AA]">
                  {item.label}
                </Link>
              </li>
            ))}
          </ul>
          <ul className="flex flex-wrap gap-x-4 gap-y-2">
            {social.map((item) => (
              <li key={item.label}>
                <a
                  href={item.href}
                  className="font-semibold text-[#0A2540] hover:text-[#20B2AA]"
                  target="_blank"
                  rel="noopener noreferrer"
                >
                  {item.label}
                </a>
              </li>
            ))}
          </ul>
        </div>
        <p className="text-sm">
          <span>{site.location}</span>
          <span aria-hidden> · </span>
          <a className="font-semibold text-[#0A2540] hover:text-[#20B2AA]" href={`mailto:${site.email}`}>
            {site.email}
          </a>
          <span aria-hidden> · </span>
          <a className="font-semibold text-[#0A2540] hover:text-[#20B2AA]" href={site.phoneHref}>
            {site.phone}
          </a>
        </p>
      </div>
    </footer>
  );
}

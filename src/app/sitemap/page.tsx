import type { Metadata } from "next";
import Link from "next/link";
import { services } from "@/content/services";
import { nav } from "@/content/site";

export const metadata: Metadata = {
  title: "Sitemap",
  description: "All main pages on the Even Better Services website.",
};

const extra = [
  { href: "/faqs", label: "FAQs" },
  { href: "/blog", label: "Blog" },
  { href: "/privacy", label: "Privacy Policy" },
  { href: "/terms", label: "Terms & Conditions" },
];

export default function SitemapPage() {
  return (
    <div className="bg-white">
      <section className="mx-auto max-w-3xl px-5 pb-20 pt-32 sm:px-8">
        <p className="text-xs font-semibold uppercase tracking-[0.16em] text-[#20B2AA]">Sitemap</p>
        <h1 className="mt-3 text-4xl font-bold text-[#0A2540]">Find a page</h1>
        <ul className="mt-8 space-y-3 text-base">
          {nav.map((item) => (
            <li key={item.href}>
              <Link className="font-semibold text-[#0A2540] hover:text-[#20B2AA]" href={item.href}>
                {item.label}
              </Link>
            </li>
          ))}
          {extra.map((item) => (
            <li key={item.href}>
              <Link className="font-semibold text-[#0A2540] hover:text-[#20B2AA]" href={item.href}>
                {item.label}
              </Link>
            </li>
          ))}
        </ul>
        <h2 className="mt-12 text-2xl font-bold text-[#0A2540]">Services</h2>
        <ul className="mt-4 space-y-3">
          {services.map((service) => (
            <li key={service.slug}>
              <Link
                className="font-semibold text-[#0A2540] hover:text-[#20B2AA]"
                href={`/services/${service.slug}`}
              >
                {service.name}
              </Link>
            </li>
          ))}
        </ul>
      </section>
    </div>
  );
}

import type { Metadata } from "next";
import Link from "next/link";
import { PageHero } from "@/components/PageHero";
import { posts } from "@/content/blog";
import { getServiceHref, isExternalService, services } from "@/content/services";
import { nav } from "@/content/site";

export const metadata: Metadata = {
  title: "Sitemap",
  description: "All main pages on the Even Better Services website.",
};

const extra = [
  { href: "/ai-services", label: "AI services" },
  { href: "/digital-products", label: "Digital products" },
  { href: "/faqs", label: "FAQs" },
  { href: "/blog", label: "Blog" },
  { href: "/privacy", label: "Privacy Policy" },
  { href: "/terms", label: "Terms & Conditions" },
];

export default function SitemapPage() {
  return (
    <div>
      <section className="mx-auto max-w-3xl px-5 pb-20 pt-32 sm:px-8">
        <p className="text-xs font-semibold uppercase tracking-[0.16em] text-[#7af6ec]">Sitemap</p>
        <h1 className="display mt-3 text-4xl text-white">Find a page</h1>
        <ul className="mt-8 space-y-3 text-base">
          {nav.map((item) => (
            <li key={item.href}>
              <Link className="font-semibold text-white hover:text-[#7af6ec]" href={item.href}>
                {item.label}
              </Link>
            </li>
          ))}
          {extra.map((item) => (
            <li key={item.href}>
              <Link className="font-semibold text-white hover:text-[#7af6ec]" href={item.href}>
                {item.label}
              </Link>
            </li>
          ))}
        </ul>
        <h2 className="display mt-12 text-2xl text-white">Services</h2>
        <ul className="mt-4 space-y-3">
          {services.map((service) => (
            <li key={service.slug}>
              <Link
                className="font-semibold text-white hover:text-[#7af6ec]"
                href={`/services/${service.slug}`}
              >
                {service.name}
              </Link>
            </li>
          ))}
        </ul>
      </section>
    </>
  );
}

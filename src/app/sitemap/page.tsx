import type { Metadata } from "next";
import Link from "next/link";
import { nav, site } from "@/content/site";
import { services } from "@/content/services";

export const metadata: Metadata = {
  title: "Sitemap",
  description: `HTML sitemap for ${site.name}.`,
};

export default function SitemapPage() {
  return (
    <div className="bg-white">
      <section className="mx-auto max-w-3xl px-5 py-14 sm:px-8 sm:py-16">
        <h1 className="text-4xl font-bold text-navy">Sitemap</h1>
        <p className="mt-4 text-[var(--text)]">Find your way around evenbetterservices.uk.</p>

        <h2 className="mt-10 text-xl font-bold text-navy">Main pages</h2>
        <ul className="mt-4 space-y-2">
          {nav.map((item) => (
            <li key={item.href}>
              <Link href={item.href} className="font-medium text-navy hover:text-teal">
                {item.label}
              </Link>
            </li>
          ))}
          <li>
            <Link href="/privacy" className="font-medium text-navy hover:text-teal">
              Privacy Policy
            </Link>
          </li>
          <li>
            <Link href="/terms" className="font-medium text-navy hover:text-teal">
              Terms &amp; Conditions
            </Link>
          </li>
        </ul>

        <h2 className="mt-10 text-xl font-bold text-navy">Services</h2>
        <ul className="mt-4 space-y-2">
          {services.map((service) => (
            <li key={service.slug}>
              <Link
                href={`/services?focus=${service.slug}`}
                className="font-medium text-navy hover:text-teal"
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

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
  { href: "/", label: "Home" },
  { href: "/privacy", label: "Privacy" },
  { href: "/terms", label: "Terms" },
];

export default function SitemapPage() {
  return (
    <>
      <PageHero eyebrow="Sitemap" title="Find a page." description="Every main page on this site, plus each service and journal note." />
      <section className="shell grid gap-10 py-14 md:grid-cols-3">
        <div>
          <h2 className="display text-2xl text-navy">Pages</h2>
          <ul className="mt-4 space-y-2">
            {extra.map((item) => (
              <li key={item.href}>
                <Link className="font-semibold text-navy hover:text-teal" href={item.href}>
                  {item.label}
                </Link>
              </li>
            ))}
            {nav.map((item) => (
              <li key={item.href}>
                <Link className="font-semibold text-navy hover:text-teal" href={item.href}>
                  {item.label}
                </Link>
              </li>
            ))}
          </ul>
        </div>
        <div>
          <h2 className="display text-2xl text-navy">Services</h2>
          <ul className="mt-4 space-y-2">
            {services.map((service) => (
              <li key={service.slug}>
                {isExternalService(service) ? (
                  <a className="font-semibold text-navy hover:text-teal" href={getServiceHref(service)} target="_blank" rel="noopener noreferrer">
                    {service.name}
                  </a>
                ) : (
                  <Link className="font-semibold text-navy hover:text-teal" href={`/services/${service.slug}`}>
                    {service.name}
                  </Link>
                )}
              </li>
            ))}
          </ul>
        </div>
        <div>
          <h2 className="display text-2xl text-navy">Journal</h2>
          <ul className="mt-4 space-y-2">
            {posts.map((post) => (
              <li key={post.slug}>
                <Link className="font-semibold text-navy hover:text-teal" href={`/blog/${post.slug}`}>
                  {post.title}
                </Link>
              </li>
            ))}
          </ul>
        </div>
      </section>
    </>
  );
}

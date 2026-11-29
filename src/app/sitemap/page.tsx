import type { Metadata } from "next";
import Link from "next/link";
import { PageHero } from "@/components/PageHero";
import { ServiceNavLink } from "@/components/ServiceNavLink";
import { posts } from "@/content/blog";
import { services } from "@/content/services";
import { nav } from "@/content/site";

export const metadata: Metadata = {
  title: "Sitemap",
  description: "All main pages on the Even Better Services website.",
};

const pages = [
  { href: "/", label: "Home" },
  ...nav,
  { href: "/ai-services", label: "AI services" },
  { href: "/digital-products", label: "Digital products" },
  { href: "/privacy", label: "Privacy Policy" },
  { href: "/terms", label: "Terms & Conditions" },
];

const headingClass = "text-xs font-extrabold uppercase tracking-[0.18em] text-teal";

export default function SitemapPage() {
  return (
    <>
      <PageHero eyebrow="Sitemap" title="Find a page" compact />
      <section className="section pt-12">
        <div className="shell grid gap-6 md:grid-cols-3">
          <div className="card p-6 sm:p-7">
            <h2 className={headingClass}>Pages</h2>
            <ul className="mt-5 space-y-3">
              {pages.map((page) => (
                <li key={page.href}>
                  <Link className="footer-link" href={page.href}>
                    {page.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>
          <div className="card p-6 sm:p-7">
            <h2 className={headingClass}>Services</h2>
            <ul className="mt-5 space-y-3">
              {services.map((service) => (
                <li key={service.slug}>
                  <ServiceNavLink className="footer-link" service={service}>
                    {service.name}
                  </ServiceNavLink>
                </li>
              ))}
            </ul>
          </div>
          <div className="card p-6 sm:p-7">
            <h2 className={headingClass}>Journal</h2>
            <ul className="mt-5 space-y-3">
              {posts.map((post) => (
                <li key={post.slug}>
                  <Link className="footer-link" href={`/blog/${post.slug}`}>
                    {post.title}
                  </Link>
                </li>
              ))}
            </ul>
          </div>
        </div>
      </section>
    </>
  );
}

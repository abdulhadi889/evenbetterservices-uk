import type { Metadata } from "next";
import Link from "next/link";
import { PageHero } from "@/components/PageHero";
import { posts } from "@/content/blog";
import { businesses } from "@/content/businesses";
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
            <h2 className={headingClass}>Businesses</h2>
            <ul className="mt-5 space-y-3">
              {businesses.map((business) => (
                <li key={business.code}>
                  {business.external ? (
                    <a className="footer-link" href={business.href} target="_blank" rel="noopener noreferrer">
                      {business.name} ↗
                    </a>
                  ) : (
                    <Link className="footer-link" href={business.href}>
                      {business.name}
                    </Link>
                  )}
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

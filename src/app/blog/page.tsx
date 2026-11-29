import type { Metadata } from "next";
import Link from "next/link";
import { CtaBand } from "@/components/CtaBand";
import { FadeIn } from "@/components/FadeIn";
import { PageHero } from "@/components/PageHero";
import { posts } from "@/content/blog";
import { site } from "@/content/site";
import { formatPostDate } from "@/lib/format";

export const metadata: Metadata = {
  title: "Blogs",
  description: `Notes from ${site.name} on AI, automation, and delivery.`,
};

export default function BlogPage() {
  const [featured, ...rest] = posts;

  return (
    <>
      <PageHero
        eyebrow="Blogs"
        title="From the floor."
        description="Short notes on delivery."
        compact
      />
      <section className="section pt-12">
        <div className="shell">
          {featured ? (
            <FadeIn>
              <Link href={`/blog/${featured.slug}`} className="cta-band group block p-7 transition hover:-translate-y-1 sm:p-12">
                <p className="text-xs font-bold uppercase tracking-[0.16em] text-teal">
                  Featured · {formatPostDate(featured.date)} · {featured.readingMinutes} min
                </p>
                <h2 className="display mt-4 max-w-3xl text-3xl sm:text-5xl">{featured.title}</h2>
                <p className="mt-4 max-w-2xl text-soft">{featured.excerpt}</p>
                <span className="btn-link mt-6">
                  Read article <span className="arrow">→</span>
                </span>
              </Link>
            </FadeIn>
          ) : null}

          <div className="mt-6 grid gap-4 md:grid-cols-2">
            {rest.map((post) => (
              <Link key={post.slug} href={`/blog/${post.slug}`} className="card card-hover flex flex-col p-6 sm:p-7">
                <time dateTime={post.date} className="text-xs font-semibold tracking-[0.08em] text-muted">
                  {formatPostDate(post.date)} · {post.readingMinutes} min
                </time>
                <span className="mt-3 text-xl font-extrabold leading-snug text-white">{post.title}</span>
                <span className="mt-2 flex-1 text-sm leading-relaxed text-muted">{post.excerpt}</span>
                <span className="btn-link mt-5 text-sm">
                  Read <span className="arrow">→</span>
                </span>
              </Link>
            ))}
          </div>
        </div>
      </section>
      <CtaBand
        title="Building something similar?"
        description="Bring the brief."
        primaryLabel="Contact"
        secondaryHref="/services"
        secondaryLabel="Catalogue"
      />
    </>
  );
}

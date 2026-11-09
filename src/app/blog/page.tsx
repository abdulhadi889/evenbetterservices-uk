import type { Metadata } from "next";
import Link from "next/link";
import { PageHero } from "@/components/PageHero";
import { Reveal } from "@/components/Reveal";
import { posts } from "@/content/blog";
import { site } from "@/content/site";

export const metadata: Metadata = {
  title: "Blogs",
  description: `Insights from ${site.name} on AI, automation, IoT, and digital delivery for employers.`,
};

export default function BlogPage() {
  return (
    <div className="atmosphere">
      <PageHero
        eyebrow="Blogs"
        title="Notes from the delivery floor."
        description="Practical writing on AI systems, edge computing, commerce, and how employers should buy technology."
      />

      <section className="mx-auto max-w-6xl px-5 py-16 sm:px-8 sm:py-24">
        <div className="space-y-0">
          {posts.map((post, index) => (
            <Reveal key={post.slug} delay={(index % 3) * 0.05}>
              <article className="grid gap-4 border-t border-line py-10 md:grid-cols-[0.35fr_1fr] md:gap-10">
                <div className="text-sm text-muted">
                  <time dateTime={post.date}>
                    {new Date(post.date).toLocaleDateString("en-GB", {
                      day: "numeric",
                      month: "long",
                      year: "numeric",
                    })}
                  </time>
                  <p className="mt-1">{post.readingMinutes} min read</p>
                </div>
                <div>
                  <div className="flex flex-wrap gap-2">
                    {post.tags.map((tag) => (
                      <span key={tag} className="text-xs font-semibold uppercase tracking-[0.14em] text-green">
                        {tag}
                      </span>
                    ))}
                  </div>
                  <h2 className="mt-3 font-[family-name:var(--font-display)] text-2xl font-bold text-navy sm:text-3xl">
                    <Link href={`/blog/${post.slug}`} className="hover:text-green">
                      {post.title}
                    </Link>
                  </h2>
                  <p className="mt-3 max-w-2xl text-base leading-relaxed text-muted">
                    {post.excerpt}
                  </p>
                </div>
              </article>
            </Reveal>
          ))}
        </div>
      </section>
    </div>
  );
}

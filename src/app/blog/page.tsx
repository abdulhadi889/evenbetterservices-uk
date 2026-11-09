import type { Metadata } from "next";
import Link from "next/link";
import { CtaBand } from "@/components/CtaBand";
import { PageHero } from "@/components/PageHero";
import { Reveal } from "@/components/Reveal";
import { posts } from "@/content/blog";
import { site } from "@/content/site";
import { formatPostDate } from "@/lib/format";

export const metadata: Metadata = {
  title: "Blogs",
  description: `Notes from ${site.name} on AI, automation, and delivery.`,
};

export default function BlogPage() {
  return (
    <div className="bg-ink">
      <PageHero
        eyebrow="Blogs"
        title="From the floor."
        description="Short notes on delivery."
        compact
      />

      <section className="mx-auto max-w-6xl px-5 py-14 sm:px-8 sm:py-20">
        <div className="divide-y divide-white/10 overflow-hidden rounded-2xl border border-white/10">
          {posts.map((post, index) => (
            <Reveal key={post.slug} delay={(index % 4) * 0.04} y={24}>
              <Link
                href={`/blog/${post.slug}`}
                className="group grid gap-2 px-5 py-6 transition hover:bg-panel sm:grid-cols-[8rem_1fr_auto] sm:items-center sm:gap-8 sm:px-6"
              >
                <time
                  dateTime={post.date}
                  className="font-[family-name:var(--font-mono)] text-xs tracking-[0.08em] text-muted"
                >
                  {formatPostDate(post.date)}
                </time>
                <div>
                  <h2 className="font-[family-name:var(--font-display)] text-xl font-bold tracking-tight text-white transition group-hover:text-green-bright">
                    {post.title}
                  </h2>
                  <p className="mt-1 line-clamp-1 text-sm text-muted">{post.excerpt}</p>
                </div>
                <span className="hidden text-sm font-semibold text-green-bright sm:inline">
                  Read →
                </span>
              </Link>
            </Reveal>
          ))}
        </div>
      </section>

      <CtaBand
        title="Building something similar?"
        description="Bring the brief."
        primaryLabel="Contact"
        secondaryHref="/services"
        secondaryLabel="Services"
      />
    </div>
  );
}

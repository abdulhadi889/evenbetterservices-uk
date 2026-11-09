import type { Metadata } from "next";
import Link from "next/link";
import { Button } from "@/components/Button";
import { CtaBand } from "@/components/CtaBand";
import { PageHero } from "@/components/PageHero";
import { Reveal } from "@/components/Reveal";
import { VisualPanel } from "@/components/VisualPanel";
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
    <div className="bg-ink">
      <PageHero
        eyebrow="Blogs"
        title="From the floor."
        description="Short notes on delivery."
        compact
      />

      <section className="mx-auto max-w-6xl px-5 py-14 sm:px-8 sm:py-20">
        {featured ? (
          <Reveal>
            <Link
              href={`/blog/${featured.slug}`}
              className="group grid overflow-hidden rounded-2xl border border-white/[0.07] bg-panel transition hover:border-green/30 lg:grid-cols-[1.1fr_0.9fr]"
            >
              <VisualPanel
                label="Featured"
                title={featured.title}
                className="min-h-[220px] rounded-none border-0 lg:min-h-full"
              />
              <div className="flex flex-col justify-center p-6 sm:p-8">
                <p className="font-[family-name:var(--font-mono)] text-[10px] uppercase tracking-[0.16em] text-muted">
                  {formatPostDate(featured.date)} · {featured.readingMinutes} min
                </p>
                <h2 className="mt-3 font-[family-name:var(--font-display)] text-3xl tracking-tight text-ink-text transition group-hover:text-green-bright sm:text-4xl">
                  {featured.title}
                </h2>
                <p className="mt-3 line-clamp-2 text-sm font-light text-muted">
                  {featured.excerpt}
                </p>
                <span className="mt-6 text-sm font-medium text-metal group-hover:text-metal-soft">
                  Read article →
                </span>
              </div>
            </Link>
          </Reveal>
        ) : null}

        <div className="mt-6 divide-y divide-white/[0.06] overflow-hidden rounded-2xl border border-white/[0.07]">
          {rest.map((post, index) => (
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
                  <h2 className="font-[family-name:var(--font-display)] text-xl tracking-tight text-ink-text transition group-hover:text-green-bright sm:text-2xl">
                    {post.title}
                  </h2>
                  <p className="mt-1 line-clamp-1 text-sm font-light text-muted">
                    {post.excerpt}
                  </p>
                </div>
                <span className="hidden text-sm font-medium text-metal sm:inline">
                  Read →
                </span>
              </Link>
            </Reveal>
          ))}
        </div>

        <div className="mt-10">
          <Button href="/contact" variant="secondary">
            Have a story to solve?
          </Button>
        </div>
      </section>

      <CtaBand
        title="Building something similar?"
        description="Bring the brief."
        primaryLabel="Contact"
        secondaryHref="/services"
        secondaryLabel="Catalogue"
      />
    </div>
  );
}

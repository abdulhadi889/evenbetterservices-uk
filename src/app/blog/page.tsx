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
  description: `Insights from ${site.name} on AI, automation, IoT, and digital delivery for employers.`,
};

export default function BlogPage() {
  const [featured, ...rest] = posts;

  return (
    <div className="bg-ink">
      <PageHero
        eyebrow="Blogs"
        title="Notes from the delivery floor."
        description="Practical writing on AI systems, edge computing, commerce, and how employers should buy technology."
      />

      <section className="mx-auto max-w-6xl px-5 py-16 sm:px-8 sm:py-24">
        {featured ? (
          <Reveal>
            <Link
              href={`/blog/${featured.slug}`}
              className="group relative block overflow-hidden rounded-2xl border border-white/10 bg-panel p-8 transition hover:border-green/40 sm:p-12"
            >
              <div
                aria-hidden
                className="pointer-events-none absolute inset-0 opacity-0 transition group-hover:opacity-100"
                style={{
                  background:
                    "radial-gradient(ellipse 60% 80% at 100% 0%, rgba(43,182,115,0.18), transparent 55%)",
                }}
              />
              <div className="relative">
                <div className="flex flex-wrap items-center gap-3">
                  <span className="font-[family-name:var(--font-mono)] text-xs font-semibold uppercase tracking-[0.18em] text-green-bright">
                    Featured
                  </span>
                  <span className="text-sm text-muted">
                    {formatPostDate(featured.date)} · {featured.readingMinutes} min
                  </span>
                </div>
                <h2 className="mt-5 max-w-3xl font-[family-name:var(--font-display)] text-3xl font-bold tracking-tight text-white transition group-hover:text-green-bright sm:text-5xl">
                  {featured.title}
                </h2>
                <p className="mt-5 max-w-2xl text-base leading-relaxed text-muted sm:text-lg">
                  {featured.excerpt}
                </p>
                <p className="mt-8 text-sm font-semibold text-green-bright">
                  Read article →
                </p>
              </div>
            </Link>
          </Reveal>
        ) : null}

        <div className="mt-6 space-y-0">
          {rest.map((post, index) => (
            <Reveal key={post.slug} delay={(index % 3) * 0.05} y={36}>
              <article className="group grid gap-5 border-t border-white/10 py-12 md:grid-cols-[0.32fr_1fr] md:gap-12">
                <div>
                  <time
                    dateTime={post.date}
                    className="font-[family-name:var(--font-mono)] text-xs tracking-[0.08em] text-muted"
                  >
                    {formatPostDate(post.date)}
                  </time>
                  <p className="mt-2 text-sm text-muted">{post.readingMinutes} min read</p>
                </div>
                <div>
                  <div className="flex flex-wrap gap-3">
                    {post.tags.map((tag) => (
                      <span
                        key={tag}
                        className="font-[family-name:var(--font-mono)] text-xs font-semibold uppercase tracking-[0.14em] text-green-bright"
                      >
                        {tag}
                      </span>
                    ))}
                  </div>
                  <h2 className="mt-3 font-[family-name:var(--font-display)] text-2xl font-bold tracking-tight text-white transition group-hover:text-green-bright sm:text-3xl">
                    <Link href={`/blog/${post.slug}`}>{post.title}</Link>
                  </h2>
                  <p className="mt-4 max-w-2xl text-base leading-relaxed text-muted">
                    {post.excerpt}
                  </p>
                  <Link
                    href={`/blog/${post.slug}`}
                    className="mt-5 inline-flex text-sm font-semibold text-green-bright hover:text-white"
                  >
                    Continue reading →
                  </Link>
                </div>
              </article>
            </Reveal>
          ))}
        </div>
      </section>

      <CtaBand
        title="Have a delivery story to solve?"
        description="Bring the messy brief — we will help turn it into a programme."
        primaryLabel="Contacts"
        secondaryHref="/services"
        secondaryLabel="Our Services"
      />
    </div>
  );
}

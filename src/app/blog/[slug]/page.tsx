import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { Button } from "@/components/Button";
import { CtaBand } from "@/components/CtaBand";
import { PageHero } from "@/components/PageHero";
import { Reveal } from "@/components/Reveal";
import { VisualPanel } from "@/components/VisualPanel";
import { getPost, postSlugs, posts } from "@/content/blog";
import { site } from "@/content/site";
import { formatPostDate } from "@/lib/format";

export function generateStaticParams() {
  return postSlugs().map((slug) => ({ slug }));
}

export async function generateMetadata({
  params,
}: PageProps<"/blog/[slug]">): Promise<Metadata> {
  const { slug } = await params;
  const post = getPost(slug);
  if (!post) return { title: "Blog" };
  return {
    title: post.title,
    description: post.excerpt,
    alternates: { canonical: `${site.url}/blog/${post.slug}` },
  };
}

export default async function BlogPostPage({ params }: PageProps<"/blog/[slug]">) {
  const { slug } = await params;
  const post = getPost(slug);
  if (!post) notFound();

  const others = posts.filter((p) => p.slug !== post.slug).slice(0, 2);

  return (
    <div className="bg-ink">
      <PageHero eyebrow="Blogs" title={post.title} description={post.excerpt} compact>
        <div className="flex flex-wrap items-center gap-4 text-sm text-muted">
          <time dateTime={post.date} className="font-[family-name:var(--font-mono)] tracking-wide">
            {formatPostDate(post.date)}
          </time>
          <span aria-hidden>·</span>
          <span>{post.readingMinutes} min read</span>
          <span aria-hidden>·</span>
          <span className="flex flex-wrap gap-2">
            {post.tags.map((tag) => (
              <span
                key={tag}
                className="font-[family-name:var(--font-mono)] text-[10px] uppercase tracking-[0.14em] text-metal"
              >
                {tag}
              </span>
            ))}
          </span>
        </div>
      </PageHero>

      <article className="mx-auto max-w-6xl px-5 py-14 sm:px-8 sm:py-20">
        <div className="grid gap-10 lg:grid-cols-[0.85fr_1.15fr] lg:gap-14">
          <Reveal>
            <VisualPanel
              label="Article"
              title="Notes from delivery."
              tone="graphite"
              className="sticky top-28 min-h-[240px]"
            />
          </Reveal>
          <div>
            <Reveal>
              <div className="space-y-6 text-base font-light leading-[1.8] text-muted sm:text-lg">
                {post.body.map((paragraph, i) => (
                  <p
                    key={paragraph.slice(0, 24)}
                    className={
                      i === 0
                        ? "first-letter:float-left first-letter:mr-3 first-letter:font-[family-name:var(--font-display)] first-letter:text-5xl first-letter:leading-none first-letter:text-green-bright sm:first-letter:text-6xl"
                        : undefined
                    }
                  >
                    {paragraph}
                  </p>
                ))}
              </div>
            </Reveal>

            <Reveal>
              <div className="mt-12 flex flex-wrap items-center justify-between gap-4 border-t border-white/[0.06] pt-8">
                <Button href="/blog" variant="ghost">
                  ← Back to Blogs
                </Button>
                <Button href="/contact">Talk to us</Button>
              </div>
            </Reveal>
          </div>
        </div>

        {others.length ? (
          <div className="mt-16">
            <p className="font-[family-name:var(--font-mono)] text-[11px] font-medium uppercase tracking-[0.18em] text-muted">
              Keep reading
            </p>
            <div className="mt-6 grid gap-3 sm:grid-cols-2">
              {others.map((item) => (
                <Link
                  key={item.slug}
                  href={`/blog/${item.slug}`}
                  className="rounded-2xl border border-white/[0.06] bg-panel p-5 transition hover:border-green/30"
                >
                  <h3 className="font-[family-name:var(--font-display)] text-xl text-ink-text">
                    {item.title}
                  </h3>
                  <p className="mt-2 line-clamp-2 text-sm font-light text-muted">
                    {item.excerpt}
                  </p>
                </Link>
              ))}
            </div>
          </div>
        ) : null}
      </article>

      <CtaBand
        title="Building something similar?"
        description="We help employers turn these ideas into shipped systems."
        primaryLabel="Contact"
        secondaryHref="/services"
        secondaryLabel="Catalogue"
      />
    </div>
  );
}

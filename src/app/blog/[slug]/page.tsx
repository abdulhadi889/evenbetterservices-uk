import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { CtaBand } from "@/components/CtaBand";
import { PageHero } from "@/components/PageHero";
import { Reveal } from "@/components/Reveal";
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
    <div className="atmosphere">
      <PageHero eyebrow="Blogs" title={post.title} description={post.excerpt}>
        <div className="flex flex-wrap items-center gap-4 text-sm text-white/65">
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
                className="font-[family-name:var(--font-mono)] text-xs uppercase tracking-[0.14em] text-green-bright"
              >
                {tag}
              </span>
            ))}
          </span>
        </div>
      </PageHero>

      <article className="mx-auto max-w-3xl px-5 py-16 sm:px-8 sm:py-24">
        <Reveal>
          <div className="space-y-7 text-base leading-[1.75] text-muted sm:text-lg">
            {post.body.map((paragraph, i) => (
              <p
                key={paragraph.slice(0, 24)}
                className={
                  i === 0
                    ? "first-letter:float-left first-letter:mr-3 first-letter:font-[family-name:var(--font-display)] first-letter:text-5xl first-letter:font-bold first-letter:leading-none first-letter:text-navy sm:first-letter:text-6xl"
                    : undefined
                }
              >
                {paragraph}
              </p>
            ))}
          </div>
        </Reveal>

        <Reveal>
          <div className="mt-14 flex flex-wrap items-center justify-between gap-4 border-t border-line pt-8">
            <Link
              href="/blog"
              className="text-sm font-semibold text-navy underline decoration-green/40 underline-offset-4 hover:decoration-green"
            >
              ← Back to Blogs
            </Link>
            <Link
              href="/contact"
              className="rounded-full bg-navy px-5 py-2.5 text-sm font-semibold text-white hover:bg-navy-soft"
            >
              Talk to us
            </Link>
          </div>
        </Reveal>

        {others.length ? (
          <div className="mt-16">
            <p className="font-[family-name:var(--font-mono)] text-xs font-semibold uppercase tracking-[0.18em] text-muted">
              Keep reading
            </p>
            <div className="mt-6 grid gap-6 sm:grid-cols-2">
              {others.map((item) => (
                <Link
                  key={item.slug}
                  href={`/blog/${item.slug}`}
                  className="hover-lift border-t border-line pt-5 transition hover:border-green"
                >
                  <h3 className="font-[family-name:var(--font-display)] text-lg font-bold text-navy">
                    {item.title}
                  </h3>
                  <p className="mt-2 text-sm text-muted">{item.excerpt}</p>
                </Link>
              ))}
            </div>
          </div>
        ) : null}
      </article>

      <CtaBand
        title="Building something similar?"
        description="We help employers turn these ideas into shipped systems."
        primaryLabel="Contacts"
        secondaryHref="/services"
        secondaryLabel="Our Services"
      />
    </div>
  );
}

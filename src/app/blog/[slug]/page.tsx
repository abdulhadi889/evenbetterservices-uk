import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { Button } from "@/components/Button";
import { CtaBand } from "@/components/CtaBand";
import { PageHero } from "@/components/PageHero";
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
  if (!post) return { title: "Journal" };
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

  const others = posts.filter((item) => item.slug !== post.slug).slice(0, 2);

  return (
    <>
      <PageHero eyebrow="Journal" title={post.title} description={post.excerpt}>
        <div className="flex flex-wrap items-center gap-3 text-sm font-semibold text-muted">
          <time dateTime={post.date}>{formatPostDate(post.date)}</time>
          <span aria-hidden>·</span>
          <span>{post.readingMinutes} min read</span>
          {post.tags.map((tag) => (
            <span key={tag} className="rounded-full bg-white px-3 py-1 text-xs uppercase tracking-wide text-teal">
              {tag}
            </span>
          ))}
        </div>
      </PageHero>
      <article className="shell max-w-3xl py-14">
        <div className="space-y-6 text-base leading-8 text-ink sm:text-lg">
          {post.body.map((paragraph) => (
            <p key={paragraph.slice(0, 32)}>{paragraph}</p>
          ))}
        </div>
        <div className="mt-12 flex flex-wrap items-center justify-between gap-4 border-t border-line pt-8">
          <Button href="/blog" variant="ghost">
            All notes
          </Button>
          <Button href="/contact">Talk to us</Button>
        </div>
        {others.length ? (
          <div className="mt-12 grid gap-3 sm:grid-cols-2">
            {others.map((item) => (
              <Link key={item.slug} href={`/blog/${item.slug}`} className="rounded-3xl border border-line bg-white p-5">
                <h2 className="display text-2xl text-navy">{item.title}</h2>
                <p className="mt-2 text-sm text-muted">{item.excerpt}</p>
              </Link>
            ))}
          </div>
        ) : null}
      </article>
      <CtaBand
        title="Bring us the real brief."
        description="We will tell you honestly if this is work we should take on."
        primaryLabel="Contact"
        secondaryHref="/services"
        secondaryLabel="Services"
      />
    </>
  );
}

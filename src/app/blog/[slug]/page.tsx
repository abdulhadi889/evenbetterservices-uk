import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { PageHero } from "@/components/PageHero";
import { Reveal } from "@/components/Reveal";
import { getPost, postSlugs } from "@/content/blog";
import { site } from "@/content/site";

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

  return (
    <div className="atmosphere">
      <PageHero eyebrow="Blogs" title={post.title} description={post.excerpt}>
        <p className="mt-6 text-sm text-white/60">
          <time dateTime={post.date}>
            {new Date(post.date).toLocaleDateString("en-GB", {
              day: "numeric",
              month: "long",
              year: "numeric",
            })}
          </time>
          {" · "}
          {post.readingMinutes} min read
        </p>
      </PageHero>

      <article className="mx-auto max-w-3xl px-5 py-16 sm:px-8 sm:py-24">
        <Reveal>
          <div className="space-y-6 text-base leading-relaxed text-muted sm:text-lg">
            {post.body.map((paragraph) => (
              <p key={paragraph.slice(0, 24)}>{paragraph}</p>
            ))}
          </div>
        </Reveal>
        <div className="mt-12 border-t border-line pt-8">
          <Link
            href="/blog"
            className="text-sm font-semibold text-navy underline decoration-green/40 underline-offset-4 hover:decoration-green"
          >
            ← Back to Blogs
          </Link>
        </div>
      </article>
    </div>
  );
}

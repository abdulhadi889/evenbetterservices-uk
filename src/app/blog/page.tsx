import type { Metadata } from "next";
import Link from "next/link";
import { CtaBand } from "@/components/CtaBand";
import { PageHero } from "@/components/PageHero";
import { posts } from "@/content/blog";
import { site } from "@/content/site";
import { formatPostDate } from "@/lib/format";

export const metadata: Metadata = {
  title: "Journal",
  description: `Notes from ${site.name} on care, travel, training and choosing support.`,
};

export default function BlogPage() {
  const [featured, ...rest] = posts;

  return (
    <>
      <PageHero
        eyebrow="Journal"
        title="Notes for people making a decision."
        description="Short, practical writing on care, family travel and choosing the right kind of help."
      />
      <section className="shell py-14 sm:py-16">
        {featured ? (
          <Link href={`/blog/${featured.slug}`} className="lift block rounded-3xl bg-navy p-7 text-white sm:p-10">
            <p className="text-xs font-bold uppercase tracking-[0.16em] text-[#7ee0d6]">
              Featured · {formatPostDate(featured.date)} · {featured.readingMinutes} min
            </p>
            <h2 className="display mt-4 max-w-3xl text-4xl sm:text-5xl">{featured.title}</h2>
            <p className="mt-4 max-w-2xl text-white/75">{featured.excerpt}</p>
            <span className="mt-6 inline-flex font-bold text-[#7ee0d6]">Read article →</span>
          </Link>
        ) : null}

        <div className="mt-6 divide-y divide-line overflow-hidden rounded-2xl border border-line">
          {rest.map((post, index) => (
            <Reveal key={post.slug} delay={(index % 4) * 0.04} y={24}>
              <Link
                href={`/blog/${post.slug}`}
                className="group grid gap-2 px-5 py-6 transition hover:bg-white/5 sm:grid-cols-[8rem_1fr_auto] sm:items-center sm:gap-8 sm:px-6"
              >
                <time
                  dateTime={post.date}
                  className="font-[family-name:var(--font-mono)] text-xs tracking-[0.08em] text-muted"
                >
                  {formatPostDate(post.date)}
                </time>
                <span>
                  <span className="display block text-2xl text-navy">{post.title}</span>
                  <span className="mt-1 block text-sm text-muted">{post.excerpt}</span>
                </span>
              </Link>
            </li>
          ))}
        </ul>
      </section>
      <CtaBand
        title="Want this applied to your situation?"
        description="Tell us the outcome. We will say whether we can help."
        primaryLabel="Contact"
        secondaryHref="/services"
        secondaryLabel="Services"
      />
    </>
  );
}

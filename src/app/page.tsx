import Link from "next/link";
import { Button } from "@/components/Button";
import { CtaBand } from "@/components/CtaBand";
import { HeroAtmosphere } from "@/components/HeroAtmosphere";
import { HeroCanvas } from "@/components/HeroCanvas";
import { Reveal } from "@/components/Reveal";
import { SkillsCinema } from "@/components/SkillsCinema";
import { Stagger } from "@/components/Stagger";
import { TextReveal } from "@/components/TextReveal";
import { site } from "@/content/site";
import { services } from "@/content/services";
import { posts } from "@/content/blog";

export default function HomePage() {
  const featuredPosts = posts.slice(0, 3);

  return (
    <>
      <section className="relative min-h-[88svh] overflow-hidden atmosphere sm:min-h-[92svh]">
        <HeroAtmosphere />
        <HeroCanvas />
        <div className="relative mx-auto flex min-h-[88svh] max-w-6xl flex-col justify-end gap-0 px-5 pb-12 pt-28 sm:min-h-[92svh] sm:px-8 sm:pb-16 lg:justify-center lg:pb-14">
          <Reveal>
            <p className="font-[family-name:var(--font-mono)] text-[11px] font-medium uppercase tracking-[0.28em] text-green-bright">
              Technology for employers
            </p>
          </Reveal>
          <TextReveal
            as="h1"
            className="hero-brand mt-4 max-w-5xl text-[3.25rem] text-ink-text sm:mt-5 sm:text-7xl lg:text-[5.75rem]"
          >
            {site.name}
          </TextReveal>
          <Reveal delay={0.1}>
            <div className="mt-5 flex flex-col gap-6 sm:mt-6 sm:flex-row sm:items-end sm:justify-between">
              <p className="max-w-md text-base leading-relaxed text-muted sm:text-lg">
                {site.tagline}
              </p>
              <div className="flex flex-wrap gap-3">
                <Button href="/contact">Start a conversation</Button>
                <Button href="/services" variant="secondary">
                  View catalogue
                </Button>
              </div>
            </div>
          </Reveal>
        </div>
      </section>

      <SkillsCinema services={services} />

      <section className="relative border-y border-white/[0.06] bg-ink-elevated">
        <div className="mx-auto grid max-w-6xl gap-8 px-5 dense-section sm:px-8 lg:grid-cols-[0.85fr_1.15fr] lg:items-center">
          <div>
            <p className="font-[family-name:var(--font-mono)] text-[11px] uppercase tracking-[0.22em] text-green-bright">
              Approach
            </p>
            <h2 className="mt-2 font-[family-name:var(--font-display)] text-4xl font-extrabold tracking-tight text-ink-text sm:text-5xl">
              Quietly exacting.
            </h2>
          </div>
          <Stagger className="grid gap-3 sm:grid-cols-3" stagger={0.06}>
            {[
              { title: "Scoped", body: "Owners and checkpoints." },
              { title: "Secure", body: "Controls from day one." },
              { title: "Supported", body: "Named contacts, real SLAs." },
            ].map((item) => (
              <div key={item.title} className="rounded-2xl layer-card p-5">
                <h3 className="font-[family-name:var(--font-display)] text-xl font-bold text-ink-text">
                  {item.title}
                </h3>
                <p className="mt-1 text-sm text-muted">{item.body}</p>
              </div>
            ))}
          </Stagger>
        </div>
      </section>

      <section className="bg-ink">
        <div className="mx-auto max-w-6xl px-5 dense-section sm:px-8">
          <div className="mb-6 flex items-end justify-between gap-4">
            <div>
              <p className="font-[family-name:var(--font-mono)] text-[11px] uppercase tracking-[0.22em] text-green-bright">
                Insights
              </p>
              <h2 className="mt-2 font-[family-name:var(--font-display)] text-3xl font-extrabold text-ink-text sm:text-4xl">
                From the field.
              </h2>
            </div>
            <Link
              href="/blog"
              className="text-sm font-semibold text-green-bright hover:text-metal-soft"
            >
              All →
            </Link>
          </div>
          <div className="grid gap-3 md:grid-cols-3">
            {featuredPosts.map((post, i) => (
              <Reveal key={post.slug} delay={i * 0.05}>
                <Link
                  href={`/blog/${post.slug}`}
                  className="group block rounded-2xl layer-card p-5 transition hover:-translate-y-1"
                >
                  <p className="font-[family-name:var(--font-mono)] text-[10px] uppercase tracking-[0.16em] text-muted">
                    {post.date}
                  </p>
                  <h3 className="mt-3 font-[family-name:var(--font-display)] text-lg font-bold tracking-tight text-ink-text transition group-hover:text-green-bright">
                    {post.title}
                  </h3>
                </Link>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      <CtaBand
        title="Ready when you are."
        description="Share the brief — we reply within a day."
        primaryLabel="Contact"
        secondaryHref="/services"
        secondaryLabel="Catalogue"
      />
    </>
  );
}

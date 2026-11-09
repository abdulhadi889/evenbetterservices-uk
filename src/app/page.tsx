import Link from "next/link";
import { Button } from "@/components/Button";
import { HeroCanvas } from "@/components/HeroCanvas";
import { Reveal } from "@/components/Reveal";
import { TextReveal } from "@/components/TextReveal";
import { Stagger } from "@/components/Stagger";
import { SectionHeading } from "@/components/SectionHeading";
import { HomeServiceBento } from "@/components/HomeServiceBento";
import { CtaBand } from "@/components/CtaBand";
import { site } from "@/content/site";
import { services } from "@/content/services";
import { posts } from "@/content/blog";

export default function HomePage() {
  const featuredPosts = posts.slice(0, 3);

  return (
    <>
      <section className="relative min-h-[100svh] overflow-hidden atmosphere">
        <HeroCanvas />
        <div
          aria-hidden
          className="pointer-events-none absolute inset-x-0 bottom-0 h-40 bg-gradient-to-t from-ink to-transparent"
        />
        <div className="relative mx-auto flex min-h-[100svh] max-w-6xl flex-col justify-end px-5 pb-16 pt-32 sm:px-8 sm:pb-24 lg:justify-center lg:pb-20">
          <Reveal>
            <p className="font-[family-name:var(--font-mono)] text-[11px] font-medium uppercase tracking-[0.28em] text-metal">
              Technology for employers
            </p>
          </Reveal>
          <TextReveal
            as="h1"
            className="hero-brand mt-6 max-w-5xl text-[3.4rem] text-ink-text sm:text-7xl lg:text-[6.5rem]"
          >
            {site.name}
          </TextReveal>
          <Reveal delay={0.12}>
            <p className="mt-6 max-w-lg text-lg font-light leading-relaxed text-muted sm:text-xl">
              {site.tagline}.
            </p>
          </Reveal>
          <Reveal delay={0.22}>
            <div className="mt-10 flex flex-wrap items-center gap-3">
              <Button href="/contact" className="px-8 py-3.5">
                Start a conversation
              </Button>
              <Button href="/services" variant="secondary" className="px-8 py-3.5">
                View catalogue
              </Button>
            </div>
          </Reveal>
        </div>
      </section>

      <section className="relative border-t border-white/[0.06] bg-ink">
        <div className="relative mx-auto max-w-6xl px-5 py-20 sm:px-8 sm:py-28">
          <SectionHeading eyebrow="Capabilities" title="What we deliver." />
          <HomeServiceBento services={services} />
          <div className="mt-10">
            <Link
              href="/services"
              className="text-sm font-medium tracking-wide text-metal transition hover:text-metal-soft"
            >
              Full catalogue →
            </Link>
          </div>
        </div>
      </section>

      <section className="border-t border-white/[0.06] bg-ink-elevated">
        <div className="mx-auto max-w-6xl px-5 py-20 sm:px-8 sm:py-28">
          <div className="grid gap-12 lg:grid-cols-[1fr_1.15fr] lg:items-start">
            <SectionHeading eyebrow="Approach" title="Quietly exacting." />
            <Stagger className="grid gap-3 sm:grid-cols-3" stagger={0.08}>
              {[
                { title: "Scoped", body: "Owners and checkpoints." },
                { title: "Secure", body: "Controls from day one." },
                { title: "Supported", body: "Named contacts, real SLAs." },
              ].map((item) => (
                <div
                  key={item.title}
                  className="rounded-2xl border border-white/[0.06] bg-panel p-5 transition hover:border-green/30"
                >
                  <h3 className="font-[family-name:var(--font-display)] text-2xl text-ink-text">
                    {item.title}
                  </h3>
                  <p className="mt-2 text-sm font-light text-muted">{item.body}</p>
                </div>
              ))}
            </Stagger>
          </div>
        </div>
      </section>

      <section className="border-t border-white/[0.06] bg-ink">
        <div className="mx-auto max-w-6xl px-5 py-20 sm:px-8 sm:py-28">
          <div className="flex items-end justify-between gap-4">
            <SectionHeading eyebrow="Insights" title="From the field." />
            <Link
              href="/blog"
              className="shrink-0 text-sm font-medium text-metal hover:text-metal-soft"
            >
              All →
            </Link>
          </div>
          <div className="mt-10 grid gap-3 md:grid-cols-3">
            {featuredPosts.map((post, i) => (
              <Reveal key={post.slug} delay={i * 0.06}>
                <Link
                  href={`/blog/${post.slug}`}
                  className="group block rounded-2xl border border-white/[0.06] bg-panel p-5 transition hover:-translate-y-1 hover:border-green/30"
                >
                  <p className="font-[family-name:var(--font-mono)] text-[10px] uppercase tracking-[0.18em] text-muted">
                    {post.date}
                  </p>
                  <h3 className="mt-3 font-[family-name:var(--font-display)] text-xl leading-snug text-ink-text transition group-hover:text-green-bright">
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

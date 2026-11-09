import Link from "next/link";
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
        <div className="relative mx-auto flex min-h-[100svh] max-w-6xl flex-col justify-end px-5 pb-20 pt-36 sm:px-8 sm:pb-28 lg:justify-center lg:pb-24">
          <Reveal>
            <p className="font-[family-name:var(--font-mono)] text-xs font-semibold uppercase tracking-[0.22em] text-green-bright">
              For employers
            </p>
          </Reveal>
          <TextReveal
            as="h1"
            className="mt-5 max-w-4xl font-[family-name:var(--font-display)] text-5xl font-bold leading-[0.95] tracking-tight text-white sm:text-7xl lg:text-8xl"
          >
            {site.name}
          </TextReveal>
          <Reveal delay={0.15}>
            <p className="mt-5 max-w-md text-lg text-white/70 sm:text-xl">
              {site.tagline}.
            </p>
          </Reveal>
          <Reveal delay={0.25}>
            <div className="mt-9 flex flex-wrap gap-3">
              <Link
                href="/contact"
                className="rounded-full bg-green px-7 py-3.5 text-sm font-semibold text-white shadow-[0_0_40px_rgba(31,170,108,0.35)] transition hover:bg-green-bright"
              >
                Talk to us
              </Link>
              <Link
                href="/services"
                className="rounded-full border border-white/20 bg-white/5 px-7 py-3.5 text-sm font-semibold text-white backdrop-blur transition hover:bg-white/10"
              >
                Services
              </Link>
            </div>
          </Reveal>
        </div>
      </section>

      <section className="relative border-t border-white/10 bg-ink">
        <div className="relative mx-auto max-w-6xl px-5 py-20 sm:px-8 sm:py-28">
          <SectionHeading eyebrow="Capabilities" title="Ten services." />
          <HomeServiceBento services={services} />
          <div className="mt-8">
            <Link
              href="/services"
              className="text-sm font-semibold text-green-bright hover:text-white"
            >
              Full catalogue →
            </Link>
          </div>
        </div>
      </section>

      <section className="border-t border-white/10 bg-ink-elevated">
        <div className="mx-auto max-w-6xl px-5 py-20 sm:px-8 sm:py-28">
          <div className="grid gap-10 lg:grid-cols-[0.9fr_1.1fr] lg:items-start">
            <SectionHeading eyebrow="Approach" title="Clear delivery." />
            <Stagger className="grid gap-3 sm:grid-cols-3" stagger={0.08}>
              {[
                { title: "Scoped", body: "Owners and checkpoints." },
                { title: "Secure", body: "Controls from day one." },
                { title: "Supported", body: "Named contacts, real SLAs." },
              ].map((item) => (
                <div
                  key={item.title}
                  className="rounded-2xl border border-white/10 bg-panel p-5 transition hover:border-green/40"
                >
                  <h3 className="font-[family-name:var(--font-display)] text-lg font-bold text-white">
                    {item.title}
                  </h3>
                  <p className="mt-1 text-sm text-muted">{item.body}</p>
                </div>
              ))}
            </Stagger>
          </div>
        </div>
      </section>

      <section className="border-t border-white/10 bg-ink">
        <div className="mx-auto max-w-6xl px-5 py-20 sm:px-8 sm:py-28">
          <div className="flex items-end justify-between gap-4">
            <SectionHeading eyebrow="Insights" title="From the field." />
            <Link
              href="/blog"
              className="shrink-0 text-sm font-semibold text-green-bright hover:text-white"
            >
              All →
            </Link>
          </div>
          <div className="mt-10 grid gap-3 md:grid-cols-3">
            {featuredPosts.map((post, i) => (
              <Reveal key={post.slug} delay={i * 0.06}>
                <Link
                  href={`/blog/${post.slug}`}
                  className="group block rounded-2xl border border-white/10 bg-panel p-5 transition hover:-translate-y-1 hover:border-green/40"
                >
                  <p className="font-[family-name:var(--font-mono)] text-[10px] uppercase tracking-[0.16em] text-muted">
                    {post.date}
                  </p>
                  <h3 className="mt-3 font-[family-name:var(--font-display)] text-lg font-bold tracking-tight text-white transition group-hover:text-green-bright">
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
        secondaryLabel="Services"
      />
    </>
  );
}

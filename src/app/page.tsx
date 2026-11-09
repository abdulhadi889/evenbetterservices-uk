import Link from "next/link";
import { HeroCanvas } from "@/components/HeroCanvas";
import { AmbientCanvas } from "@/components/AmbientCanvas";
import { Reveal } from "@/components/Reveal";
import { TextReveal } from "@/components/TextReveal";
import { Stagger } from "@/components/Stagger";
import { SectionHeading } from "@/components/SectionHeading";
import { ServiceCard } from "@/components/ServiceCard";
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
              Technology partner for employers
            </p>
          </Reveal>
          <TextReveal
            as="h1"
            className="mt-6 max-w-4xl font-[family-name:var(--font-display)] text-5xl font-bold leading-[0.95] tracking-tight text-white sm:text-7xl lg:text-8xl"
          >
            {site.name}
          </TextReveal>
          <Reveal delay={0.15}>
            <p className="mt-6 max-w-xl text-lg leading-relaxed text-white/70 sm:text-xl">
              {site.tagline}. Clear delivery across infrastructure, security,
              applications, and support — built for teams that need results, not
              theatre.
            </p>
          </Reveal>
          <Reveal delay={0.25}>
            <div className="mt-10 flex flex-wrap gap-3">
              <Link
                href="/contact"
                className="rounded-full bg-green px-7 py-3.5 text-sm font-semibold text-white shadow-[0_0_40px_rgba(31,170,108,0.35)] transition hover:bg-green-bright"
              >
                Start a conversation
              </Link>
              <Link
                href="/services"
                className="rounded-full border border-white/20 bg-white/5 px-7 py-3.5 text-sm font-semibold text-white backdrop-blur transition hover:bg-white/10"
              >
                Explore services
              </Link>
            </div>
          </Reveal>
        </div>
      </section>

      <section className="relative border-t border-white/10 bg-ink">
        <div className="pointer-events-none absolute inset-0 opacity-40">
          <AmbientCanvas />
        </div>
        <div className="relative mx-auto max-w-6xl px-5 py-24 sm:px-8 sm:py-32">
          <SectionHeading
            eyebrow="Capabilities"
            title="Ten services. One accountable partner."
            description="Every engagement starts with clarity — what you need, why it matters, and how we deliver. Browse the full stack below."
          />
          <div className="mt-14 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
            {services.map((service, index) => (
              <ServiceCard
                key={service.slug}
                service={service}
                index={index}
                featured={index === 0 || index === 5}
              />
            ))}
          </div>
        </div>
      </section>

      <section className="border-t border-white/10 bg-ink-elevated">
        <div className="mx-auto max-w-6xl px-5 py-24 sm:px-8 sm:py-32">
          <div className="grid gap-12 lg:grid-cols-[1.1fr_0.9fr] lg:items-center">
            <SectionHeading
              eyebrow="Why employers choose us"
              title="Practical technology with a premium finish."
              description="We sit between board-level priorities and day-to-day systems — security that holds, platforms that scale, and support that answers."
            />
            <Stagger className="space-y-4">
              {[
                {
                  title: "Outcome-led delivery",
                  body: "Scoped work with clear owners, checkpoints, and documentation — not open-ended retainers that drift.",
                },
                {
                  title: "Security in the grain",
                  body: "Identity, endpoints, and cloud controls designed in from day one, not bolted on after an incident.",
                },
                {
                  title: "Human support",
                  body: "Named contacts, sensible SLAs, and engineers who know your environment — not a ticket black hole.",
                },
              ].map((item) => (
                <div
                  key={item.title}
                  className="rounded-2xl border border-white/10 bg-panel p-6 transition hover:border-green/40"
                >
                  <h3 className="font-[family-name:var(--font-display)] text-xl font-bold text-white">
                    {item.title}
                  </h3>
                  <p className="mt-2 text-sm leading-relaxed text-muted">
                    {item.body}
                  </p>
                </div>
              ))}
            </Stagger>
          </div>
        </div>
      </section>

      <section className="border-t border-white/10 bg-ink">
        <div className="mx-auto max-w-6xl px-5 py-24 sm:px-8 sm:py-32">
          <div className="flex flex-col gap-6 sm:flex-row sm:items-end sm:justify-between">
            <SectionHeading
              eyebrow="Insights"
              title="Notes from the field."
              description="Practical writing on IT, security, and delivery for growing teams."
            />
            <Link
              href="/blog"
              className="shrink-0 text-sm font-semibold text-green-bright hover:text-white"
            >
              View all articles →
            </Link>
          </div>
          <div className="mt-12 grid gap-4 md:grid-cols-3">
            {featuredPosts.map((post, i) => (
              <Reveal key={post.slug} delay={i * 0.08}>
                <Link
                  href={`/blog/${post.slug}`}
                  className="group flex h-full flex-col rounded-2xl border border-white/10 bg-panel p-6 transition hover:-translate-y-1 hover:border-green/40"
                >
                  <p className="font-[family-name:var(--font-mono)] text-xs uppercase tracking-[0.16em] text-muted">
                    {post.date}
                  </p>
                  <h3 className="mt-4 font-[family-name:var(--font-display)] text-xl font-bold tracking-tight text-white transition group-hover:text-green-bright">
                    {post.title}
                  </h3>
                  <p className="mt-3 flex-1 text-sm leading-relaxed text-muted">
                    {post.excerpt}
                  </p>
                </Link>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      <CtaBand
        title="Ready when you are."
        description="Tell us what is blocked, fragile, or next on the roadmap — we will respond with a clear next step."
        primaryLabel="Contact us"
        secondaryHref="/services"
        secondaryLabel="Browse services"
      />
    </>
  );
}

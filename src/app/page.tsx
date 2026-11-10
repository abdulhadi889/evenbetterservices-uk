import Link from "next/link";
import { Button } from "@/components/Button";
import { CtaBand } from "@/components/CtaBand";
import { HeroAtmosphere } from "@/components/HeroAtmosphere";
import { HeroCanvas } from "@/components/HeroCanvas";
import { Reveal } from "@/components/Reveal";
import { SkillsCinema } from "@/components/SkillsCinema";
import { Stagger } from "@/components/Stagger";
import { TextReveal } from "@/components/TextReveal";
import { aboutCopy, homeIntro, site } from "@/content/site";
import { services } from "@/content/services";

export default function HomePage() {
  return (
    <>
      <section className="relative min-h-[90svh] overflow-hidden atmosphere sm:min-h-[94svh]">
        <HeroAtmosphere />
        <HeroCanvas />
        <div className="relative mx-auto flex min-h-[90svh] max-w-6xl flex-col justify-end px-5 pb-14 pt-28 sm:min-h-[94svh] sm:px-8 sm:pb-20 lg:justify-center lg:pb-16">
          <Reveal>
            <p className="font-[family-name:var(--font-mono)] text-[11px] font-medium uppercase tracking-[0.28em] text-green-bright">
              {site.domain}
            </p>
          </Reveal>
          <TextReveal
            as="h1"
            className="hero-brand mt-4 max-w-5xl text-[3.1rem] text-ink-text sm:mt-5 sm:text-7xl lg:text-[5.5rem]"
          >
            {site.name}
          </TextReveal>
          <Reveal delay={0.08}>
            <p className="mt-5 max-w-2xl font-[family-name:var(--font-display)] text-xl font-semibold tracking-tight text-ink-text sm:mt-6 sm:text-2xl">
              {homeIntro.title}
            </p>
          </Reveal>
          <Reveal delay={0.14}>
            <div className="mt-4 max-w-2xl space-y-3 text-base leading-relaxed text-muted sm:text-[1.05rem]">
              {homeIntro.paragraphs.map((paragraph) => (
                <p key={paragraph}>{paragraph}</p>
              ))}
            </div>
          </Reveal>
          <Reveal delay={0.2}>
            <div className="mt-8 flex flex-wrap gap-3">
              <Button href="/services">Explore services</Button>
              <Button href="/contact" variant="secondary">
                Get in touch
              </Button>
              <a
                href={site.phoneHref}
                className="inline-flex items-center text-sm font-semibold text-green-bright hover:text-metal-soft"
              >
                {site.phone}
              </a>
            </div>
          </Reveal>
        </div>
      </section>

      <SkillsCinema services={services} />

      <section className="relative border-y border-white/[0.06] bg-ink-elevated">
        <div className="mx-auto grid max-w-6xl gap-10 px-5 dense-section sm:px-8 lg:grid-cols-[0.9fr_1.1fr] lg:items-start lg:gap-14">
          <Reveal>
            <p className="font-[family-name:var(--font-mono)] text-[11px] uppercase tracking-[0.22em] text-green-bright">
              About
            </p>
            <h2 className="mt-3 font-[family-name:var(--font-display)] text-4xl font-extrabold tracking-tight text-ink-text sm:text-5xl">
              {aboutCopy.title}
            </h2>
            <Link
              href="/about"
              className="mt-6 inline-flex text-sm font-semibold text-green-bright hover:text-metal-soft"
            >
              More about us →
            </Link>
          </Reveal>
          <Stagger className="space-y-4" stagger={0.08}>
            {aboutCopy.paragraphs.map((paragraph) => (
              <p key={paragraph} className="text-base leading-relaxed text-muted sm:text-lg">
                {paragraph}
              </p>
            ))}
          </Stagger>
        </div>
      </section>

      <section className="bg-ink">
        <div className="mx-auto max-w-6xl px-5 dense-section sm:px-8">
          <Reveal>
            <p className="font-[family-name:var(--font-mono)] text-[11px] uppercase tracking-[0.22em] text-green-bright">
              Reach us
            </p>
            <h2 className="mt-2 font-[family-name:var(--font-display)] text-3xl font-extrabold text-ink-text sm:text-4xl">
              Greater Manchester & beyond
            </h2>
          </Reveal>
          <Stagger className="mt-8 grid gap-3 sm:grid-cols-3" stagger={0.06}>
            {[
              { label: "Location", value: site.location },
              { label: "Email", value: site.email, href: `mailto:${site.email}` },
              { label: "Phone", value: site.phone, href: site.phoneHref },
            ].map((item) => (
              <div key={item.label} className="rounded-2xl layer-card p-5 sm:p-6">
                <p className="font-[family-name:var(--font-mono)] text-[10px] uppercase tracking-[0.16em] text-muted">
                  {item.label}
                </p>
                {item.href ? (
                  <a
                    href={item.href}
                    className="mt-3 block font-[family-name:var(--font-display)] text-lg font-bold tracking-tight text-ink-text hover:text-green-bright"
                  >
                    {item.value}
                  </a>
                ) : (
                  <p className="mt-3 font-[family-name:var(--font-display)] text-lg font-bold tracking-tight text-ink-text">
                    {item.value}
                  </p>
                )}
              </div>
            ))}
          </Stagger>
        </div>
      </section>

      <CtaBand
        title="Get In Touch"
        description="Have a question or want to know more? We’d love to hear from you."
        primaryLabel="Send a message"
        secondaryHref="/services"
        secondaryLabel="View services"
      />
    </>
  );
}

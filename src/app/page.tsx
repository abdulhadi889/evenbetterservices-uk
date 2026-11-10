import Link from "next/link";
import { Button } from "@/components/Button";
import { HomeHero } from "@/components/HomeHero";
import { Reveal, StaggerReveal } from "@/components/Reveal";
import { ServiceGrid } from "@/components/ServiceGrid";
import { aboutCopy, contactCopy, site } from "@/content/site";

export default function HomePage() {
  return (
    <div className="bg-white">
      <HomeHero />

      <section id="services" className="mx-auto max-w-6xl px-5 py-16 sm:px-8 sm:py-24">
        <Reveal>
          <p className="text-[11px] font-semibold uppercase tracking-[0.22em] text-teal">
            Nine services
          </p>
          <h2 className="display-title mt-3 text-3xl text-navy sm:text-4xl">Our services</h2>
          <p className="lede mt-4 max-w-2xl text-[var(--text)]">
            Click any box below to find out more about how we can help you.
          </p>
        </Reveal>
        <div className="mt-12">
          <ServiceGrid />
        </div>
      </section>

      <section
        id="about"
        className="relative overflow-hidden border-y border-line bg-[color-mix(in_srgb,var(--teal)_6%,white)]"
      >
        <div
          aria-hidden
          className="pointer-events-none absolute -left-20 bottom-0 h-64 w-64 rounded-full bg-navy/5 blur-3xl"
        />
        <div className="relative mx-auto max-w-6xl px-5 py-16 sm:px-8 sm:py-24">
          <Reveal>
            <p className="text-[11px] font-semibold uppercase tracking-[0.22em] text-teal">About</p>
            <h2 className="display-title mt-3 text-3xl text-navy sm:text-4xl">{aboutCopy.title}</h2>
          </Reveal>
          <StaggerReveal className="mt-7 max-w-3xl space-y-4 text-[var(--text)]" stagger={0.12}>
            {aboutCopy.paragraphs.map((paragraph) => (
              <p key={paragraph} className="leading-relaxed sm:text-lg">
                {paragraph}
              </p>
            ))}
          </StaggerReveal>
          <Reveal delay={0.15} className="mt-8">
            <Link href="/about" className="font-semibold text-navy transition hover:text-teal">
              Learn more about us →
            </Link>
          </Reveal>
        </div>
      </section>

      <section className="mx-auto max-w-6xl px-5 py-16 sm:px-8 sm:py-24">
        <Reveal>
          <div className="cta-panel relative overflow-hidden rounded-3xl bg-navy px-6 py-12 text-white sm:px-12 sm:py-14">
            <div
              aria-hidden
              className="pointer-events-none absolute -right-10 -top-10 h-48 w-48 rounded-full bg-teal/30 blur-3xl"
            />
            <p className="text-[11px] font-semibold uppercase tracking-[0.22em] text-teal">Contact</p>
            <h2 className="display-title mt-3 text-3xl text-white sm:text-4xl">{contactCopy.title}</h2>
            <p className="mt-4 max-w-2xl text-base text-white/80 sm:text-lg">{contactCopy.intro}</p>
            <div className="mt-8 flex flex-wrap gap-3">
              <Button href="/contact" className="!bg-teal hover:!bg-teal-hover">
                Contact us
              </Button>
              <a
                href={site.phoneHref}
                className="btn-primary !bg-white !text-navy hover:!bg-teal hover:!text-white"
              >
                Call {site.phone}
              </a>
            </div>
          </div>
        </Reveal>
      </section>
    </div>
  );
}

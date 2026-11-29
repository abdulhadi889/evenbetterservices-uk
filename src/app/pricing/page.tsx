import type { Metadata } from "next";
import type { CSSProperties } from "react";
import { Button } from "@/components/Button";
import { CtaBand } from "@/components/CtaBand";
import { FadeIn } from "@/components/FadeIn";
import { PageHero } from "@/components/PageHero";
import { pricingIntro, pricingNotes, quoteIncludes, quoteShapes } from "@/content/pricing";
import { site } from "@/content/site";

export const metadata: Metadata = {
  title: "Pricing",
  description: `How ${site.name} quotes fees. Written scope and price before work begins. Training prices are on evenbettertraining.co.uk.`,
};

export default function PricingPage() {
  return (
    <>
      <PageHero eyebrow="Pricing" title={pricingIntro.title} description={pricingIntro.lede}>
        <div className="flex flex-wrap items-center gap-4">
          <Button href="/contact">Request a quote</Button>
          <Button href={site.sister.href} variant="secondary" external>
            Training course fees ↗
          </Button>
        </div>
      </PageHero>

      <section className="section">
        <div className="shell">
          <FadeIn>
            <p className="eyebrow">How fees are set</p>
            <h2 className="display mt-4 text-4xl sm:text-5xl">Three ways a fee is set.</h2>
          </FadeIn>
          <div className="mt-10 grid gap-4 lg:grid-cols-3">
            {quoteShapes.map((shape) => (
              <article
                key={shape.name}
                className="card card-hover flex h-full flex-col p-7"
                style={{ "--accent": shape.accent } as CSSProperties}
              >
                <span className="h-1 w-14 rounded-full" style={{ background: shape.accent, boxShadow: `0 0 14px ${shape.accent}` }} aria-hidden />
                <h3 className="mt-5 text-2xl font-extrabold text-white">{shape.name}</h3>
                <p className="mt-3 flex-1 text-sm leading-relaxed text-muted">{shape.examples}</p>
                <p className="mt-5 rounded-xl border border-line bg-night/50 px-4 py-3 text-sm font-semibold text-white">
                  {shape.fee}
                </p>
              </article>
            ))}
          </div>
        </div>
      </section>

      <section className="section section-glow pt-0">
        <div className="shell">
          <div className="cta-band grid gap-8 p-7 sm:p-12 lg:grid-cols-2">
            <div>
              <p className="eyebrow is-violet">Every quote</p>
              <h2 className="display mt-4 text-3xl sm:text-4xl">What you receive before you decide.</h2>
            </div>
            <ul className="space-y-3">
              {quoteIncludes.map((item) => (
                <li key={item} className="flex gap-3 rounded-2xl border border-line bg-night/60 px-4 py-3 text-sm font-semibold text-white">
                  <span className="text-teal" aria-hidden>
                    ✓
                  </span>
                  {item}
                </li>
              ))}
            </ul>
          </div>
        </div>
      </section>

      <section className="shell grid gap-4 pb-8 md:grid-cols-3">
        {pricingNotes.map((note) => (
          <article key={note.title} className="card p-7">
            <h3 className="text-xl font-extrabold text-white">{note.title}</h3>
            <p className="mt-3 text-sm leading-relaxed text-muted">{note.body}</p>
          </article>
        ))}
      </section>

      <CtaBand
        title="Tell us the outcome. We will price the work."
        description={`Email ${site.email} or call ${site.phone}.`}
        primaryLabel="Get a written quote"
        secondaryHref="/services"
        secondaryLabel="Browse services"
      />
    </>
  );
}

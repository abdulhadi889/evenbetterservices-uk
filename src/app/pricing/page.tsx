import type { Metadata } from "next";
import { Button } from "@/components/Button";
import { CtaBand } from "@/components/CtaBand";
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
        <div className="flex flex-wrap gap-3">
          <Button href="/contact">Request a quote</Button>
          <Button href={site.sister.href} variant="ghost" external>
            Training course fees
          </Button>
        </div>
      </PageHero>

      <section className="shell py-14 sm:py-16">
        <h2 className="display text-4xl text-navy">Three ways a fee is set.</h2>
        <div className="mt-8 grid gap-4 lg:grid-cols-3">
          {quoteShapes.map((shape) => (
            <article key={shape.name} className="flex h-full flex-col rounded-3xl border border-line bg-white p-6">
              <span className="h-1.5 w-14 rounded-full" style={{ background: shape.accent }} aria-hidden />
              <h3 className="display mt-4 text-3xl text-navy">{shape.name}</h3>
              <p className="mt-3 text-sm leading-relaxed text-muted">{shape.examples}</p>
              <p className="mt-4 text-sm font-bold text-navy">{shape.fee}</p>
            </article>
          ))}
        </div>
      </section>

      <section className="border-y border-line bg-white/70">
        <div className="shell grid gap-8 py-14 lg:grid-cols-2">
          <div>
            <p className="eyebrow">Every quote</p>
            <h2 className="display mt-3 text-4xl text-navy">What you receive before you decide.</h2>
          </div>
          <ul className="space-y-3">
            {quoteIncludes.map((item) => (
              <li key={item} className="rounded-2xl bg-white px-4 py-3 text-sm font-semibold text-navy">
                {item}
              </li>
            ))}
          </ul>
        </div>
      </section>

      <section className="shell grid gap-4 py-14 md:grid-cols-3">
        {pricingNotes.map((note) => (
          <article key={note.title} className="rounded-3xl bg-navy p-6 text-white">
            <h3 className="display text-2xl">{note.title}</h3>
            <p className="mt-3 text-sm leading-relaxed text-white/75">{note.body}</p>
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

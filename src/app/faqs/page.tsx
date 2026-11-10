import type { Metadata } from "next";
import { Button } from "@/components/Button";
import { CtaBand } from "@/components/CtaBand";
import { FaqAccordion } from "@/components/FaqAccordion";
import { PageHero } from "@/components/PageHero";
import { Reveal } from "@/components/Reveal";
import { faqs } from "@/content/faqs";
import { site } from "@/content/site";

export const metadata: Metadata = {
  title: "FAQs",
  description: `FAQs about working with ${site.name}.`,
};

export default function FaqsPage() {
  return (
    <div className="bg-ink">
      <PageHero
        eyebrow="FAQs"
        title="Straight answers."
        description="What buyers ask before they start."
        compact
      >
        <Button href="/contact" variant="secondary">
          Still unsure? Contact us
        </Button>
      </PageHero>

      <section className="mx-auto max-w-3xl px-5 py-14 sm:px-8 sm:py-20">
        <Reveal>
          <div className="overflow-hidden rounded-2xl border border-white/[0.07] bg-ink-elevated px-5 sm:px-7">
            <FaqAccordion items={faqs} />
          </div>
        </Reveal>
      </section>

      <CtaBand
        title="Still unsure?"
        description="Send a note."
        primaryLabel="Contact"
        secondaryHref="/services"
        secondaryLabel="Catalogue"
      />
    </div>
  );
}

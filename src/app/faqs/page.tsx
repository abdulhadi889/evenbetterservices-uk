import type { Metadata } from "next";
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
        description={`${faqs.length} questions buyers ask first.`}
        compact
      />

      <section className="mx-auto max-w-3xl px-5 py-14 sm:px-8 sm:py-20">
        <Reveal>
          <FaqAccordion items={faqs} />
        </Reveal>
      </section>

      <CtaBand
        title="Still unsure?"
        description="Send a note."
        primaryLabel="Contact"
        secondaryHref="/services"
        secondaryLabel="Services"
      />
    </div>
  );
}

import type { Metadata } from "next";
import { CtaBand } from "@/components/CtaBand";
import { FaqAccordion } from "@/components/FaqAccordion";
import { PageHero } from "@/components/PageHero";
import { Reveal } from "@/components/Reveal";
import { faqs } from "@/content/faqs";
import { site } from "@/content/site";

export const metadata: Metadata = {
  title: "FAQs",
  description: `Frequently asked questions about working with ${site.name}.`,
};

export default function FaqsPage() {
  return (
    <div className="atmosphere">
      <PageHero
        eyebrow="FAQs"
        title="Straight answers for busy buyers."
        description="A short briefing on how we work, where we are based, and what happens after you get in touch."
      >
        <p className="font-[family-name:var(--font-mono)] text-xs tracking-[0.18em] text-white/55">
          {faqs.length} QUESTIONS
        </p>
      </PageHero>

      <section className="mx-auto max-w-3xl px-5 py-16 sm:px-8 sm:py-24">
        <Reveal>
          <FaqAccordion items={faqs} />
        </Reveal>
      </section>

      <CtaBand
        title="Still unsure?"
        description="Send a note — we will point you to the right service."
        primaryLabel="Contacts"
        secondaryHref="/services"
        secondaryLabel="Browse services"
      />
    </div>
  );
}

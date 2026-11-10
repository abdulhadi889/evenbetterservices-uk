import type { Metadata } from "next";
import { Button } from "@/components/Button";
import { CtaBand } from "@/components/CtaBand";
import { FaqAccordion } from "@/components/FaqAccordion";
import { PageHero } from "@/components/PageHero";
import { faqs } from "@/content/faqs";
import { site } from "@/content/site";

export const metadata: Metadata = {
  title: "FAQs",
  description: `Frequently asked questions about ${site.name}, services and fees.`,
};

export default function FaqsPage() {
  return (
    <>
      <PageHero
        eyebrow="FAQs"
        title="Straight answers before you get in touch."
        description="Who we help, how fees are set, and what happens after you send a message."
      >
        <Button href="/contact" variant="secondary">
          Still unsure? Contact us
        </Button>
      </PageHero>
      <section className="shell max-w-3xl py-14 sm:py-16">
        <div className="panel px-5 sm:px-7">
          <FaqAccordion items={faqs} />
        </div>
      </section>
      <CtaBand
        title="Ask us directly."
        description="A short note is enough to start."
        primaryLabel="Contact"
        secondaryHref="/pricing"
        secondaryLabel="Pricing"
      />
    </>
  );
}

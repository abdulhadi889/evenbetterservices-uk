import type { Metadata } from "next";
import { Button } from "@/components/Button";
import { CtaBand } from "@/components/CtaBand";
import { HeroAtmosphere } from "@/components/HeroAtmosphere";
import { PageHero } from "@/components/PageHero";
import { SkillsShowcase } from "@/components/SkillsShowcase";
import { services } from "@/content/services";
import { site } from "@/content/site";

export const metadata: Metadata = {
  title: "Our Services",
  description: `Technology services from ${site.name} for employers.`,
};

export default function ServicesPage() {
  return (
    <div className="bg-ink">
      <div className="relative overflow-hidden">
        <HeroAtmosphere />
        <PageHero
          eyebrow="Our Services"
          title="The catalogue."
          description="Depth on every capability — logos, outcomes, next steps."
          compact
        >
          <div className="flex flex-wrap gap-3">
            <Button href="/contact">Request a scope</Button>
            <Button href="/faqs" variant="secondary">
              FAQs
            </Button>
          </div>
        </PageHero>
      </div>

      <section className="relative border-t border-white/[0.06]">
        <div className="pointer-events-none absolute inset-0 mesh-glow" aria-hidden />
        <div className="relative mx-auto max-w-6xl px-5 py-12 sm:px-8 sm:py-16">
          <SkillsShowcase services={services} />
        </div>
      </section>

      <CtaBand
        title="Not sure which fits?"
        description="Tell us the outcome."
        primaryLabel="Talk to us"
        secondaryHref="/faqs"
        secondaryLabel="FAQs"
      />
    </div>
  );
}

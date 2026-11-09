import type { Metadata } from "next";
import { Button } from "@/components/Button";
import { CtaBand } from "@/components/CtaBand";
import { PageHero } from "@/components/PageHero";
import { ServicesCatalog } from "@/components/ServicesCatalog";
import { VisualPanel } from "@/components/VisualPanel";
import { services } from "@/content/services";
import { site } from "@/content/site";

export const metadata: Metadata = {
  title: "Our Services",
  description: `Technology services from ${site.name} for employers.`,
};

export default function ServicesPage() {
  return (
    <div className="bg-ink">
      <PageHero
        eyebrow="Our Services"
        title="The catalogue."
        description="Expand a row for outcomes."
        compact
      >
        <div className="flex flex-wrap gap-3">
          <Button href="/contact">Request a scope</Button>
          <Button href="/faqs" variant="secondary">
            FAQs
          </Button>
        </div>
      </PageHero>

      <section className="relative border-t border-white/[0.06]">
        <div className="relative mx-auto grid max-w-6xl gap-8 px-5 py-14 sm:px-8 sm:py-20 lg:grid-cols-[0.75fr_1.25fr] lg:items-start">
          <VisualPanel
            label="Capabilities"
            title="Pick one — or combine."
            className="min-h-[240px] lg:sticky lg:top-28"
          />
          <ServicesCatalog services={services} />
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

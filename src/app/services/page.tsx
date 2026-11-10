import type { Metadata } from "next";
import { Button } from "@/components/Button";
import { CtaBand } from "@/components/CtaBand";
import { HeroAtmosphere } from "@/components/HeroAtmosphere";
import { PageHero } from "@/components/PageHero";
import { SkillsShowcase } from "@/components/SkillsShowcase";
import { services } from "@/content/services";
import { site } from "@/content/site";

export const metadata: Metadata = {
  title: "Services",
  description: `Explore nine Even Better Services offerings for families, individuals and businesses. Contact ${site.email}.`,
};

export default function ServicesPage() {
  return (
    <div className="bg-ink">
      <div className="relative overflow-hidden">
        <HeroAtmosphere />
        <PageHero
          eyebrow="Services"
          title="Nine services. One trusted brand."
          description="Click any box to find out more about how we can help you."
          compact
        >
          <div className="flex flex-wrap gap-3">
            <Button href="/contact">Get in touch</Button>
            <Button href="/about" variant="secondary">
              About us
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
        title="Get In Touch"
        description="Have a question or want to know more? We’d love to hear from you."
        primaryLabel="Send a message"
        secondaryHref="/about"
        secondaryLabel="About us"
      />
    </div>
  );
}

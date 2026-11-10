import type { Metadata } from "next";
import { Button } from "@/components/Button";
import { PageIntro } from "@/components/PageIntro";
import { Reveal } from "@/components/Reveal";
import { ServiceGrid } from "@/components/ServiceGrid";
import { site } from "@/content/site";

export const metadata: Metadata = {
  title: "Services",
  description: `Explore the nine Even Better Services offerings for families, individuals and businesses across the UK. Contact ${site.email}.`,
};

export default function ServicesPage() {
  return (
    <div className="bg-white">
      <PageIntro
        eyebrow="Services"
        title="Nine services. One trusted brand."
        description="Click any box to expand the full description and discover how we can support you."
        tone="mist"
      />

      <section className="mx-auto max-w-6xl px-5 py-14 sm:px-8 sm:py-20">
        <ServiceGrid />
        <Reveal className="mt-14 text-center">
          <Button href="/contact">Discuss your needs</Button>
        </Reveal>
      </section>
    </div>
  );
}

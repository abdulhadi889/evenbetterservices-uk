import type { Metadata } from "next";
import { Button } from "@/components/Button";
import { CtaBand } from "@/components/CtaBand";
import { PageHero } from "@/components/PageHero";
import { ServiceGrid } from "@/components/ServiceGrid";
import { services } from "@/content/services";
import { site } from "@/content/site";

export const metadata: Metadata = {
  title: "Services",
  description: `Explore nine Even Better Services offerings for families, individuals and businesses. Contact ${site.email}.`,
};

export default function ServicesPage() {
  return (
    <div className="bg-white">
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

      <section className="border-t border-line bg-[#f7fbfb]">
        <div className="mx-auto max-w-6xl px-5 py-12 sm:px-8 sm:py-16">
          <ServiceGrid services={services} />
        </div>
      </section>

      <CtaBand
        title="Get In Touch"
        description="Have a question or want to know more? We’d love to hear from you."
        primaryLabel="Send Message"
        secondaryHref="/about"
        secondaryLabel="About us"
      />
    </div>
  );
}

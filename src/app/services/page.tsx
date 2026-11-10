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
    <>
      <PageHero
        eyebrow="Services"
        title="Nine services. One trusted team."
        description="Choose the job you need done. Each page explains who it is for, what you can expect, and how to ask for a written quote."
      >
        <div className="flex flex-wrap gap-3">
          <Button href="/contact">Get in touch</Button>
          <Button href="/pricing" variant="ghost">
            How fees work
          </Button>
        </div>
      </PageHero>
      <section className="shell py-14 sm:py-16">
        <ServiceGrid services={services} />
      </section>
      <CtaBand
        title="Not sure which service fits?"
        description="Describe the outcome. We will point you to the right conversation."
        primaryLabel="Send a message"
        secondaryHref="/faqs"
        secondaryLabel="Read FAQs"
      />
    </>
  );
}

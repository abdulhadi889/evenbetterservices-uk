import type { Metadata } from "next";
import { CtaBand } from "@/components/CtaBand";
import { PageHero } from "@/components/PageHero";
import { ServiceCatalog } from "@/components/ServiceCatalog";
import { businessServices, services, softwareServices } from "@/content/services";
import { site } from "@/content/site";

export const metadata: Metadata = {
  title: "Services",
  description: `AI, software, training, care, business growth, holidays, staffing and utilities from Even Better Services. Contact ${site.email}.`,
};

export default function ServicesPage() {
  return (
    <>
      <PageHero
        eyebrow={`${services.length} services`}
        title="Every service, one trusted team."
        description="Software and AI for growing businesses, plus everyday support for families and individuals — open any card for the full detail."
      >
        <div className="flex flex-wrap gap-3">
          <a href="#software" className="btn btn-primary">
            Software &amp; AI · {softwareServices.length}
          </a>
          <a href="#everyday" className="btn btn-outline">
            Everyday services · {businessServices.length}
          </a>
        </div>
      </PageHero>

      <section className="section">
        <div className="shell">
          <ServiceCatalog />
        </div>
      </section>

      <CtaBand
        title="Not sure which service fits?"
        description="Tell us what you need — or ask a question and we will guide you."
        primaryLabel="Send a message"
        secondaryHref="/digital-products"
        secondaryLabel="Digital products"
      />
    </>
  );
}

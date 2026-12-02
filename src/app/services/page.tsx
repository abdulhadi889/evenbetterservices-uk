import type { Metadata } from "next";
import { BrandPillars } from "@/components/BrandPillars";
import { CtaBand } from "@/components/CtaBand";
import { PageHero } from "@/components/PageHero";
import { services } from "@/content/services";
import { site } from "@/content/site";

export const metadata: Metadata = {
  title: "Services",
  description: `Training, business growth, products and AI from Even Better Services. Contact ${site.email}.`,
};

export default function ServicesPage() {
  return (
    <>
      <PageHero
        eyebrow={`${services.length} businesses`}
        title="Training. Business. EBST. EBP."
        description="Three focused brands up top, with Even Better Products featured below — pick a brand to learn more."
      />

      <section className="section">
        <div className="shell">
          <BrandPillars />
        </div>
      </section>

      <CtaBand
        title="Not sure which business fits?"
        description="Tell us what you need — or ask a question and we will guide you."
        primaryLabel="Send a message"
        primaryHref="/contact"
        secondaryHref="/about"
        secondaryLabel="About us"
      />
    </>
  );
}

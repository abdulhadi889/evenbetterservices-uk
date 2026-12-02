import type { Metadata } from "next";
import { BusinessBoxes } from "@/components/BusinessBoxes";
import { CtaBand } from "@/components/CtaBand";
import { PageHero } from "@/components/PageHero";
import { businesses } from "@/content/businesses";
import { site } from "@/content/site";

export const metadata: Metadata = {
  title: "Our businesses",
  description: `Even Better Training, Business, Studio and Products — four businesses from one trusted team. Contact ${site.email}.`,
};

export default function ServicesPage() {
  return (
    <>
      <PageHero
        eyebrow={`${businesses.length} businesses`}
        title="Four businesses, one trusted team."
        description="Training, business support, software and AI, and everyday products — pick the business that fits what you need."
      />

      <section className="section">
        <div className="shell">
          <BusinessBoxes />
        </div>
      </section>

      <CtaBand
        title="Not sure which business fits?"
        description="Tell us what you need — or ask a question and we will guide you."
        primaryLabel="Send a message"
        secondaryHref="/digital-products"
        secondaryLabel="Digital products"
      />
    </>
  );
}

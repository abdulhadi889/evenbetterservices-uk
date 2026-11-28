import type { Metadata } from "next";
import { CtaBand } from "@/components/CtaBand";
import { FadeIn } from "@/components/FadeIn";
import { ServiceGrid } from "@/components/ServiceGrid";
import { ServicesHero } from "@/components/ServicesHero";
import { coreServices } from "@/content/services";
import { site } from "@/content/site";

export const metadata: Metadata = {
  title: "Services",
  description: `Training, care, business growth, holidays, staffing and utilities from Even Better Services. Contact ${site.email}.`,
};

export default function ServicesPage() {
  return (
    <div className="bg-transparent">
      <ServicesHero />

      <section id="services" className="services-board border-t border-white/10">
        <div className="mx-auto max-w-6xl px-5 py-14 sm:px-8 sm:py-20">
          <FadeIn className="max-w-2xl">
            <p className="text-sm font-medium text-[#ff7a18]">Our services</p>
            <h2 className="display mt-2 text-3xl text-white sm:text-4xl lg:text-5xl">
              Everything you need day to day
            </h2>
            <p className="mt-4 max-w-xl text-base leading-relaxed text-[#c3ccc8]">
              Open any card for the full detail. Digital products and household ranges sit on their own pages.
            </p>
          </FadeIn>
          <div className="mt-10">
            <ServiceGrid services={coreServices} />
          </div>
        </div>
      </section>

      <CtaBand
        title="Get In Touch"
        description="Tell us which service you need — or ask a question and we will guide you."
        primaryLabel="Send Message"
        secondaryHref="/digital-products"
        secondaryLabel="Digital products"
      />
    </div>
  );
}

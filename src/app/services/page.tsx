import type { Metadata } from "next";
import Link from "next/link";
import { CtaBand } from "@/components/CtaBand";
import { PageHero } from "@/components/PageHero";
import { ServicesCatalog } from "@/components/ServicesCatalog";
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
        <Link
          href="/contact"
          className="inline-flex rounded-full bg-green px-6 py-3 text-sm font-semibold text-white transition hover:bg-green-bright"
        >
          Request a scope
        </Link>
      </PageHero>

      <section className="relative border-t border-white/[0.06]">
        <div className="relative mx-auto max-w-6xl px-5 py-14 sm:px-8 sm:py-20">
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

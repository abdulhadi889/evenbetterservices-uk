import type { Metadata } from "next";
import Link from "next/link";
import { CtaBand } from "@/components/CtaBand";
import { PageHero } from "@/components/PageHero";
import { ServicesCatalog } from "@/components/ServicesCatalog";
import { services } from "@/content/services";
import { site } from "@/content/site";

export const metadata: Metadata = {
  title: "Our Services",
  description: `Ten technology services from ${site.name} for employers.`,
};

export default function ServicesPage() {
  return (
    <div className="bg-ink">
      <PageHero
        eyebrow="Our Services"
        title="The catalogue."
        description="Ten offers. Expand a row for outcomes."
        compact
      >
        <div className="flex flex-wrap items-center gap-3">
          <Link
            href="/contact"
            className="rounded-full bg-green px-6 py-3 text-sm font-semibold text-white shadow-[0_0_28px_rgba(31,170,108,0.3)] transition hover:bg-green-bright"
          >
            Request a scope
          </Link>
          <span className="font-[family-name:var(--font-mono)] text-xs tracking-[0.16em] text-white/55">
            01–10
          </span>
        </div>
      </PageHero>

      <section className="relative border-t border-white/10">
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

import type { Metadata } from "next";
import { Button } from "@/components/Button";
import { ServiceGrid } from "@/components/ServiceGrid";
import { site } from "@/content/site";

export const metadata: Metadata = {
  title: "Services",
  description: `Explore the nine Even Better Services offerings for families, individuals and businesses across the UK. Contact ${site.email}.`,
};

export default function ServicesPage() {
  return (
    <div className="bg-white">
      <section className="border-b border-line bg-[color-mix(in_srgb,var(--navy)_4%,white)]">
        <div className="mx-auto max-w-6xl px-5 py-14 sm:px-8 sm:py-16">
          <p className="text-sm font-semibold uppercase tracking-[0.16em] text-teal">Services</p>
          <h1 className="mt-3 text-4xl font-bold text-navy sm:text-5xl">Nine services. One trusted brand.</h1>
          <p className="mt-4 max-w-2xl text-lg text-[var(--text)]">
            Click any box to expand the full description and discover how we can support you.
          </p>
        </div>
      </section>

      <section className="mx-auto max-w-6xl px-5 py-14 sm:px-8 sm:py-16">
        <ServiceGrid />
        <div className="mt-12 text-center">
          <Button href="/contact">Discuss your needs</Button>
        </div>
      </section>
    </div>
  );
}

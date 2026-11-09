import type { Metadata } from "next";
import Link from "next/link";
import { CtaBand } from "@/components/CtaBand";
import { PageHero } from "@/components/PageHero";
import { ServiceCard } from "@/components/ServiceCard";
import { services } from "@/content/services";
import { site } from "@/content/site";

export const metadata: Metadata = {
  title: "Our Services",
  description: `Explore ${site.name}'s ten technology services for employers — AI, vision, apps, IoT, Shopify, agents, edge, and firmware.`,
};

export default function ServicesPage() {
  return (
    <div className="bg-ink">
      <PageHero
        eyebrow="Our Services"
        title="Capabilities built for production, not pitch decks."
        description="Ten focused offers spanning AI, software, commerce, IoT, and embedded. Pick one, or combine them into a programme."
      >
        <div className="flex flex-wrap gap-3">
          <Link
            href="/contact"
            className="rounded-full bg-green px-6 py-3 text-sm font-semibold text-white shadow-[0_0_28px_rgba(31,170,108,0.3)] transition hover:bg-green-bright"
          >
            Request a scope
          </Link>
          <span className="self-center font-[family-name:var(--font-mono)] text-xs tracking-[0.16em] text-white/55">
            10 SERVICES
          </span>
        </div>
      </PageHero>

      <section className="relative border-t border-white/10">
        <div
          aria-hidden
          className="pointer-events-none absolute inset-0 mesh-glow opacity-80"
        />
        <div className="relative mx-auto max-w-6xl px-5 py-16 sm:px-8 sm:py-24">
          <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
            {services.map((service, index) => (
              <ServiceCard
                key={service.slug}
                service={service}
                index={index}
                featured={index === 0 || index === 4}
              />
            ))}
          </div>
        </div>
      </section>

      <CtaBand
        title="Not sure which service fits?"
        description="Tell us the outcome. We will map the right mix of capabilities."
        primaryLabel="Talk to us"
        secondaryHref="/faqs"
        secondaryLabel="Read FAQs"
      />
    </div>
  );
}

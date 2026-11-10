import type { Metadata } from "next";
import { Suspense } from "react";
import { Button } from "@/components/Button";
import { ContactForm } from "@/components/ContactForm";
import { PageHero } from "@/components/PageHero";
import { Reveal } from "@/components/Reveal";
import { Stagger } from "@/components/Stagger";
import { VisualPanel } from "@/components/VisualPanel";
import { contactCopy, site } from "@/content/site";

export const metadata: Metadata = {
  title: "Contact",
  description: `Get in touch with Even Better Services. Email ${site.email} or call ${site.phone}.`,
};

function FormFallback() {
  return (
    <div className="rounded-2xl border border-white/[0.07] bg-panel p-6 sm:p-8">
      <p className="text-sm text-muted">Loading form…</p>
    </div>
  );
}

const facts = [
  { label: "Location", value: "Greater Manchester, United Kingdom" },
  { label: "Email", value: site.email, href: `mailto:${site.email}` },
  { label: "Phone", value: site.phone, href: site.phoneHref },
];

export default function ContactPage() {
  return (
    <div className="bg-ink">
      <PageHero
        eyebrow="Contact"
        title={contactCopy.title}
        description={contactCopy.intro}
        compact
      />

      <section className="mx-auto max-w-6xl px-5 py-14 sm:px-8 sm:py-20">
        <div className="grid gap-10 lg:grid-cols-[0.9fr_1.1fr] lg:items-start lg:gap-14">
          <div className="space-y-8">
            <Reveal>
              <VisualPanel
                label="Direct"
                title="We’re ready to help."
                className="min-h-[200px]"
              />
            </Reveal>
            <Stagger className="space-y-5" stagger={0.06}>
              {facts.map((fact) => (
                <div key={fact.label} className="border-t border-white/[0.06] pt-4">
                  <p className="font-[family-name:var(--font-mono)] text-[11px] uppercase tracking-[0.16em] text-muted">
                    {fact.label}
                  </p>
                  {fact.href ? (
                    <a
                      href={fact.href}
                      className="mt-2 inline-block text-lg font-medium text-ink-text underline decoration-green/40 underline-offset-4 hover:decoration-green-bright"
                    >
                      {fact.value}
                    </a>
                  ) : (
                    <p className="mt-2 text-lg font-medium text-ink-text">{fact.value}</p>
                  )}
                </div>
              ))}
            </Stagger>
            <Button href="/services" variant="ghost">
              Browse services →
            </Button>
          </div>
          <Reveal delay={0.08}>
            <Suspense fallback={<FormFallback />}>
              <ContactForm />
            </Suspense>
          </Reveal>
        </div>
      </section>
    </div>
  );
}

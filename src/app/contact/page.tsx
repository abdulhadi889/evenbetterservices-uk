import type { Metadata } from "next";
import { Suspense } from "react";
import { ContactForm } from "@/components/ContactForm";
import { PageHero } from "@/components/PageHero";
import { Reveal } from "@/components/Reveal";
import { site } from "@/content/site";

export const metadata: Metadata = {
  title: "Contacts",
  description: `Contact ${site.name} at ${site.email}.`,
};

function FormFallback() {
  return (
    <div className="rounded-2xl border border-white/10 bg-panel p-6 sm:p-8">
      <p className="text-sm text-muted">Loading form…</p>
    </div>
  );
}

export default function ContactPage() {
  return (
    <div className="bg-ink">
      <PageHero
        eyebrow="Contacts"
        title="Tell us what to build."
        description={`Reply within one working day · ${site.email}`}
        compact
      />

      <section className="mx-auto max-w-xl px-5 py-14 sm:px-8 sm:py-20">
        <Reveal>
          <Suspense fallback={<FormFallback />}>
            <ContactForm />
          </Suspense>
        </Reveal>
      </section>
    </div>
  );
}

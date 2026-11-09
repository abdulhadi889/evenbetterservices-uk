import type { Metadata } from "next";
import { Suspense } from "react";
import { ContactForm } from "@/components/ContactForm";
import { PageHero } from "@/components/PageHero";
import { Reveal } from "@/components/Reveal";
import { site } from "@/content/site";

export const metadata: Metadata = {
  title: "Contacts",
  description: `Contact ${site.name} at ${site.email}. Tell us what you need to build.`,
};

function FormFallback() {
  return (
    <div className="border border-line bg-white/80 p-6 sm:p-8">
      <p className="text-sm text-muted">Loading form…</p>
    </div>
  );
}

export default function ContactPage() {
  return (
    <div className="atmosphere">
      <PageHero
        eyebrow="Contacts"
        title="Tell us what you need to build."
        description="Share organisation context, timeline, and the service you care about. We reply within one working day."
      />

      <section className="mx-auto max-w-6xl px-5 py-16 sm:px-8 sm:py-24">
        <div className="grid gap-12 lg:grid-cols-[0.9fr_1.1fr] lg:items-start">
          <Reveal>
            <div className="space-y-6">
              <div>
                <p className="text-xs font-semibold uppercase tracking-[0.18em] text-muted">
                  Email
                </p>
                <a
                  href={`mailto:${site.email}`}
                  className="mt-2 inline-block text-lg font-semibold text-navy underline decoration-green/40 underline-offset-4"
                >
                  {site.email}
                </a>
              </div>
              <div>
                <p className="text-xs font-semibold uppercase tracking-[0.18em] text-muted">
                  Based in
                </p>
                <p className="mt-2 text-lg font-semibold text-navy">{site.location}</p>
              </div>
              <p className="max-w-md text-sm leading-relaxed text-muted">
                Submissions are handled by a server action, logged for follow-up, and
                emailed when an email provider key is configured. This is not a fragile
                mailto-only form.
              </p>
            </div>
          </Reveal>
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

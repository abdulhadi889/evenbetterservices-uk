import type { Metadata } from "next";
import { Suspense } from "react";
import { ContactForm } from "@/components/ContactForm";
import { PageHero } from "@/components/PageHero";
import { Reveal } from "@/components/Reveal";
import { Stagger } from "@/components/Stagger";
import { site } from "@/content/site";

export const metadata: Metadata = {
  title: "Contacts",
  description: `Contact ${site.name} at ${site.email}. Tell us what you need to build.`,
};

function FormFallback() {
  return (
    <div className="rounded-2xl border border-white/10 bg-panel p-6 sm:p-8">
      <p className="text-sm text-muted">Loading form…</p>
    </div>
  );
}

const facts = [
  { label: "Email", value: site.email, href: `mailto:${site.email}` },
  { label: "Based in", value: site.location },
  { label: "Reply time", value: "Within 1 working day" },
];

export default function ContactPage() {
  return (
    <div className="bg-ink">
      <PageHero
        eyebrow="Contacts"
        title="Tell us what you need to build."
        description="Share organisation context, timeline, and the service you care about. We reply within one working day."
      />

      <section className="mx-auto max-w-6xl px-5 py-16 sm:px-8 sm:py-24">
        <div className="grid gap-12 lg:grid-cols-[0.85fr_1.15fr] lg:items-start lg:gap-16">
          <div>
            <Reveal>
              <p className="font-[family-name:var(--font-mono)] text-xs font-semibold uppercase tracking-[0.2em] text-green-bright">
                Reach us
              </p>
              <p className="prose-pull mt-4 text-3xl text-white sm:text-4xl">
                A real server path — not a fragile mailto form.
              </p>
              <p className="mt-5 max-w-md text-sm leading-relaxed text-muted sm:text-base">
                Submissions are handled by a server action, logged for follow-up, and
                emailed when an email provider key is configured.
              </p>
            </Reveal>
            <Stagger className="mt-10 space-y-6" stagger={0.08}>
              {facts.map((fact) => (
                <div key={fact.label} className="border-t border-white/10 pt-5">
                  <p className="font-[family-name:var(--font-mono)] text-xs font-semibold uppercase tracking-[0.18em] text-muted">
                    {fact.label}
                  </p>
                  {fact.href ? (
                    <a
                      href={fact.href}
                      className="mt-2 inline-block text-lg font-semibold text-white underline decoration-green/40 underline-offset-4 hover:decoration-green-bright"
                    >
                      {fact.value}
                    </a>
                  ) : (
                    <p className="mt-2 text-lg font-semibold text-white">{fact.value}</p>
                  )}
                </div>
              ))}
            </Stagger>
          </div>
          <Reveal delay={0.1}>
            <Suspense fallback={<FormFallback />}>
              <ContactForm />
            </Suspense>
          </Reveal>
        </div>
      </section>
    </div>
  );
}

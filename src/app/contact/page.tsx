import type { Metadata } from "next";
import { Suspense } from "react";
import { ContactForm } from "@/components/ContactForm";
import { PageIntro } from "@/components/PageIntro";
import { Reveal } from "@/components/Reveal";
import { contactCopy, site } from "@/content/site";

export const metadata: Metadata = {
  title: "Contact",
  description: `Get in touch with Even Better Services. Email ${site.email} or call ${site.phone}.`,
};

function FormFallback() {
  return (
    <div className="rounded-2xl border border-line bg-white p-6 sm:p-8">
      <p className="text-sm text-muted">Loading form…</p>
    </div>
  );
}

export default function ContactPage() {
  return (
    <div className="bg-white">
      <PageIntro
        eyebrow="Contact"
        title={contactCopy.title}
        description={contactCopy.intro}
        tone="teal"
      />

      <section className="mx-auto max-w-6xl px-5 py-14 sm:px-8 sm:py-20">
        <div className="grid gap-10 lg:grid-cols-[0.9fr_1.1fr] lg:items-start">
          <Reveal>
            <div className="rounded-2xl border border-line bg-white p-6 shadow-[0_8px_24px_rgba(0,0,0,0.08)] sm:p-8">
              <h2 className="display-title text-2xl text-navy">Direct contact</h2>
              <ul className="mt-6 space-y-5 text-[var(--text)]">
                <li>
                  <p className="text-[11px] font-semibold uppercase tracking-[0.18em] text-teal">
                    Location
                  </p>
                  <p className="mt-2 text-lg tracking-tight">📍 Greater Manchester, United Kingdom</p>
                </li>
                <li>
                  <p className="text-[11px] font-semibold uppercase tracking-[0.18em] text-teal">
                    Email
                  </p>
                  <a
                    href={`mailto:${site.email}`}
                    className="mt-2 inline-block text-lg font-medium tracking-tight text-navy hover:text-teal"
                  >
                    📧 {site.email}
                  </a>
                </li>
                <li>
                  <p className="text-[11px] font-semibold uppercase tracking-[0.18em] text-teal">
                    Phone
                  </p>
                  <a
                    href={site.phoneHref}
                    className="mt-2 inline-block text-lg font-medium tracking-tight text-navy hover:text-teal"
                  >
                    📞 {site.phone}
                  </a>
                </li>
              </ul>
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

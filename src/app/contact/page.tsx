import type { Metadata } from "next";
import { Suspense } from "react";
import { ContactForm } from "@/components/ContactForm";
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
      <section className="border-b border-line bg-[color-mix(in_srgb,var(--teal)_6%,white)]">
        <div className="mx-auto max-w-6xl px-5 py-14 sm:px-8 sm:py-16">
          <p className="text-sm font-semibold uppercase tracking-[0.16em] text-teal">Contact</p>
          <h1 className="mt-3 text-4xl font-bold text-navy sm:text-5xl">{contactCopy.title}</h1>
          <p className="mt-4 max-w-2xl text-lg text-[var(--text)]">{contactCopy.intro}</p>
        </div>
      </section>

      <section className="mx-auto max-w-6xl px-5 py-14 sm:px-8 sm:py-16">
        <div className="grid gap-10 lg:grid-cols-[0.9fr_1.1fr] lg:items-start">
          <div className="space-y-6">
            <div className="rounded-2xl border border-line bg-white p-6 shadow-[0_8px_24px_rgba(0,0,0,0.08)]">
              <h2 className="text-xl font-bold text-navy">Direct contact</h2>
              <ul className="mt-5 space-y-4 text-[var(--text)]">
                <li>
                  <p className="text-xs font-semibold uppercase tracking-[0.14em] text-teal">Location</p>
                  <p className="mt-1">📍 Greater Manchester, United Kingdom</p>
                </li>
                <li>
                  <p className="text-xs font-semibold uppercase tracking-[0.14em] text-teal">Email</p>
                  <a href={`mailto:${site.email}`} className="mt-1 inline-block font-medium text-navy hover:text-teal">
                    📧 {site.email}
                  </a>
                </li>
                <li>
                  <p className="text-xs font-semibold uppercase tracking-[0.14em] text-teal">Phone</p>
                  <a href={site.phoneHref} className="mt-1 inline-block font-medium text-navy hover:text-teal">
                    📞 {site.phone}
                  </a>
                </li>
              </ul>
            </div>
          </div>

          <Suspense fallback={<FormFallback />}>
            <ContactForm />
          </Suspense>
        </div>
      </section>
    </div>
  );
}

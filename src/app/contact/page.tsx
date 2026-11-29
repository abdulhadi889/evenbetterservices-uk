import type { Metadata } from "next";
import { Suspense } from "react";
import { Button } from "@/components/Button";
import { ContactForm } from "@/components/ContactForm";
import { PageHero } from "@/components/PageHero";
import { contactCopy, site } from "@/content/site";

export const metadata: Metadata = {
  title: "Contact",
  description: `Get in touch with Even Better Services. Email ${site.email} or call ${site.phone}.`,
};

const facts = [
  { label: "Location", value: site.location },
  { label: "Email", value: site.email, href: `mailto:${site.email}` },
  { label: "Phone", value: site.phone, href: site.phoneHref },
  { label: "Reply", value: "Within one working day" },
];

export default function ContactPage() {
  return (
    <>
      <PageHero eyebrow="Contact" title={contactCopy.title} description={contactCopy.intro} compact />
      <section className="section pt-12">
        <div className="shell grid gap-10 lg:grid-cols-[0.85fr_1.15fr]">
          <div>
            <ul className="space-y-3">
              {facts.map((fact) => (
                <li key={fact.label} className="card px-5 py-4">
                  <p className="text-xs font-bold uppercase tracking-[0.16em] text-teal">{fact.label}</p>
                  {fact.href ? (
                    <a className="link mt-1 inline-block text-lg font-semibold" href={fact.href}>
                      {fact.value}
                    </a>
                  ) : (
                    <p className="mt-1 text-lg font-semibold text-white">{fact.value}</p>
                  )}
                </li>
              ))}
            </ul>
            <div className="mt-8">
              <Button href="/services" variant="ghost">
                Browse services <span className="arrow">→</span>
              </Button>
            </div>
          </div>
          <Suspense fallback={<div className="card p-8 text-sm text-muted">Loading form…</div>}>
            <ContactForm />
          </Suspense>
        </div>
      </section>
    </>
  );
}

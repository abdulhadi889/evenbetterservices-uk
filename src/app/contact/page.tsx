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
      <PageHero eyebrow="Contact" title={contactCopy.title} description={contactCopy.intro} />
      <section className="shell grid gap-10 py-14 lg:grid-cols-[0.85fr_1.15fr] lg:py-16">
        <div>
          <ul className="space-y-5">
            {facts.map((fact) => (
              <li key={fact.label} className="border-t border-line pt-4">
                <p className="text-xs font-bold uppercase tracking-[0.16em] text-teal">{fact.label}</p>
                {fact.href ? (
                  <a className="mt-1 inline-block text-lg font-semibold text-navy underline decoration-[#14b8a6] underline-offset-4" href={fact.href}>
                    {fact.value}
                  </a>
                ) : (
                  <p className="mt-1 text-lg font-semibold text-navy">{fact.value}</p>
                )}
              </li>
            ))}
          </ul>
          <div className="mt-8">
            <Button href="/services" variant="ghost">
              Browse services
            </Button>
          </div>
        </div>
        <Suspense fallback={<div className="panel p-8 text-sm text-muted">Loading form…</div>}>
          <ContactForm />
        </Suspense>
      </section>
    </>
  );
}

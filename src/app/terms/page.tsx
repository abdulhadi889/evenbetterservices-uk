import type { Metadata } from "next";
import { site } from "@/content/site";

export const metadata: Metadata = {
  title: "Terms & Conditions",
  description: `Terms & Conditions for ${site.name}.`,
};

export default function TermsPage() {
  return (
    <div className="bg-white">
      <section className="mx-auto max-w-3xl px-5 py-14 sm:px-8 sm:py-16">
        <h1 className="text-4xl font-bold text-navy">Terms &amp; Conditions</h1>
        <p className="mt-4 text-sm text-muted">Last updated: 10 November 2026</p>
        <div className="mt-8 space-y-4 text-[var(--text)]">
          <p>
            By using evenbetterservices.uk you agree to these terms. The site provides general
            information about our multi-service offerings and a way to contact us.
          </p>
          <h2 className="pt-2 text-xl font-bold text-navy">Services</h2>
          <p>
            Descriptions of training, care, business, holidays, agency, products and utilities are
            informational. Specific engagements may be subject to separate agreements.
          </p>
          <h2 className="pt-2 text-xl font-bold text-navy">Accuracy</h2>
          <p>
            We aim to keep content accurate and up to date, but we do not warrant that all
            information is complete or error-free.
          </p>
          <h2 className="pt-2 text-xl font-bold text-navy">Contact</h2>
          <p>
            Email{" "}
            <a className="font-medium text-navy hover:text-teal" href={`mailto:${site.email}`}>
              {site.email}
            </a>{" "}
            or call{" "}
            <a className="font-medium text-navy hover:text-teal" href={site.phoneHref}>
              {site.phone}
            </a>
            .
          </p>
        </div>
      </section>
    </div>
  );
}

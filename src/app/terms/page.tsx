import type { Metadata } from "next";
import { PageHero } from "@/components/PageHero";
import { site } from "@/content/site";

export const metadata: Metadata = {
  title: "Terms",
  description: `Website terms for ${site.name}.`,
};

export default function TermsPage() {
  return (
    <div className="atmosphere">
      <PageHero
        eyebrow="Legal"
        title="Terms of use"
        description="Basic terms for using evenbetterservices.uk."
      />
      <section className="mx-auto max-w-3xl space-y-5 px-5 py-16 text-base leading-relaxed text-muted sm:px-8 sm:py-24 sm:text-lg">
        <p>
          This website provides general information about {site.name} and our services.
          Content is supplied without warranty and may change without notice.
        </p>
        <p>
          Project work is governed by separate written agreements, statements of work, and
          commercial terms agreed with your organisation. Nothing on this website forms a
          contract for delivery on its own.
        </p>
        <p>
          You may not misuse the site, attempt to disrupt our systems, or submit unlawful
          or abusive content through our forms.
        </p>
        <p>
          Questions:{" "}
          <a className="font-semibold text-navy underline" href={`mailto:${site.email}`}>
            {site.email}
          </a>
          .
        </p>
        <p className="text-sm">Last updated: November 2026.</p>
      </section>
    </div>
  );
}

import type { Metadata } from "next";
import { LegalSections } from "@/components/LegalSections";
import { PageHero } from "@/components/PageHero";
import { site } from "@/content/site";

export const metadata: Metadata = {
  title: "Terms",
  description: `Website terms for ${site.name}.`,
};

const clauses = [
  {
    title: "Informational site",
    body: `This website provides general information about ${site.name} and our services. It is not a quote.`,
  },
  {
    title: "Fees",
    body: "Published pages explain how fees are agreed. They are not a price list. Paid work starts only under a separate written agreement that states scope and fee.",
  },
  {
    title: "Acceptable use",
    body: "You may not misuse the site, attempt to disrupt our systems, or submit unlawful content through our forms.",
  },
  {
    title: "Contact",
    body: (
      <>
        Questions about these terms:{" "}
        <a className="link font-bold" href={`mailto:${site.email}`}>
          {site.email}
        </a>
        .
      </>
    ),
  },
];

export default function TermsPage() {
  return (
    <>
      <PageHero eyebrow="Legal" title="Terms of use" description="The basic terms for using this website." compact />
      <LegalSections sections={clauses} updated="November 2026" />
    </>
  );
}

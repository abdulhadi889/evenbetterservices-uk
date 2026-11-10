import type { Metadata } from "next";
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
    body: "email",
  },
];

export default function TermsPage() {
  return (
    <>
      <PageHero eyebrow="Legal" title="Terms of use" description="The basic terms for using this website." />
      <section className="shell max-w-3xl space-y-8 py-14">
        {clauses.map((clause, index) => (
          <article key={clause.title} className="border-t border-line pt-7">
            <p className="text-xs font-bold tracking-[0.16em] text-teal">{String(index + 1).padStart(2, "0")}</p>
            <h2 className="display mt-2 text-3xl text-navy">{clause.title}</h2>
            <p className="mt-3 leading-relaxed text-muted">
              {clause.body === "email" ? (
                <>
                  Questions about these terms:{" "}
                  <a className="font-bold text-navy underline decoration-[#14b8a6] underline-offset-4" href={`mailto:${site.email}`}>
                    {site.email}
                  </a>
                  .
                </>
              ) : (
                clause.body
              )}
            </p>
          </article>
        ))}
        <p className="text-sm text-muted">Last updated: November 2026</p>
      </section>
    </>
  );
}

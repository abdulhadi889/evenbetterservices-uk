import type { Metadata } from "next";
import { PageHero } from "@/components/PageHero";
import { Reveal } from "@/components/Reveal";
import { site } from "@/content/site";

export const metadata: Metadata = {
  title: "Terms",
  description: `Website terms for ${site.name}.`,
};

const clauses = [
  {
    title: "Informational site",
    body: `This website provides general information about ${site.name} and our services. Content is supplied without warranty and may change without notice.`,
  },
  {
    title: "Delivery contracts",
    body: "Project work is governed by separate written agreements, statements of work, and commercial terms agreed with your organisation. Nothing on this website forms a contract for delivery on its own.",
  },
  {
    title: "Acceptable use",
    body: "You may not misuse the site, attempt to disrupt our systems, or submit unlawful or abusive content through our forms.",
  },
  {
    title: "Contact",
    body: `Questions about these terms: ${site.email}.`,
  },
];

export default function TermsPage() {
  return (
    <div className="bg-ink">
      <PageHero
        eyebrow="Legal"
        title="Terms of use"
        description="Basic terms for using evenbetterservices.uk."
        compact
      />
      <section className="mx-auto max-w-3xl px-5 py-16 sm:px-8 sm:py-24">
        <div className="space-y-10">
          {clauses.map((clause, i) => (
            <Reveal key={clause.title} delay={i * 0.05}>
              <article className="border-t border-white/10 pt-8">
                <p className="font-[family-name:var(--font-mono)] text-xs font-semibold uppercase tracking-[0.18em] text-green-bright">
                  {String(i + 1).padStart(2, "0")}
                </p>
                <h2 className="mt-3 font-[family-name:var(--font-display)] text-2xl font-bold text-white">
                  {clause.title}
                </h2>
                <p className="mt-3 text-base leading-relaxed text-muted sm:text-lg">
                  {clause.title === "Contact" ? (
                    <>
                      Questions about these terms:{" "}
                      <a
                        className="font-semibold text-green-bright underline decoration-green/40 underline-offset-4"
                        href={`mailto:${site.email}`}
                      >
                        {site.email}
                      </a>
                      .
                    </>
                  ) : (
                    clause.body
                  )}
                </p>
              </article>
            </Reveal>
          ))}
        </div>
        <p className="mt-12 font-[family-name:var(--font-mono)] text-xs text-muted">
          Last updated: November 2026
        </p>
      </section>
    </div>
  );
}

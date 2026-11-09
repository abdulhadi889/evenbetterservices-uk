import type { Metadata } from "next";
import Link from "next/link";
import { PageHero } from "@/components/PageHero";
import { Reveal } from "@/components/Reveal";
import { faqs } from "@/content/faqs";
import { site } from "@/content/site";

export const metadata: Metadata = {
  title: "FAQs",
  description: `Frequently asked questions about working with ${site.name}.`,
};

export default function FaqsPage() {
  return (
    <div className="atmosphere">
      <PageHero
        eyebrow="FAQs"
        title="Straight answers for busy buyers."
        description="A short briefing on how we work, where we are based, and what happens after you get in touch."
      />

      <section className="mx-auto max-w-3xl px-5 py-16 sm:px-8 sm:py-24">
        <div className="space-y-0">
          {faqs.map((faq, index) => (
            <Reveal key={faq.question} delay={(index % 4) * 0.04}>
              <details className="group border-t border-line py-6 open:pb-8">
                <summary className="cursor-pointer list-none font-[family-name:var(--font-display)] text-xl font-bold text-navy marker:content-none">
                  <span className="flex items-start justify-between gap-4">
                    {faq.question}
                    <span className="mt-1 text-green transition group-open:rotate-45">+</span>
                  </span>
                </summary>
                <p className="mt-4 text-base leading-relaxed text-muted">{faq.answer}</p>
              </details>
            </Reveal>
          ))}
        </div>

        <Reveal>
          <div className="mt-12 border border-line bg-white/70 p-6 sm:p-8">
            <p className="font-[family-name:var(--font-display)] text-xl font-bold text-navy">
              Still unsure?
            </p>
            <p className="mt-2 text-muted">Send a note — we will point you to the right service.</p>
            <Link
              href="/contact"
              className="mt-5 inline-flex rounded-full bg-navy px-5 py-2.5 text-sm font-semibold text-white hover:bg-navy-soft"
            >
              Contacts
            </Link>
          </div>
        </Reveal>
      </section>
    </div>
  );
}

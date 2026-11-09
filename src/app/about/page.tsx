import type { Metadata } from "next";
import Link from "next/link";
import { PageHero } from "@/components/PageHero";
import { Reveal } from "@/components/Reveal";
import { site } from "@/content/site";

export const metadata: Metadata = {
  title: "About Us",
  description: `Learn how ${site.name} delivers AI, software, and IoT systems for UK employers.`,
};

export default function AboutPage() {
  return (
    <div className="atmosphere">
      <PageHero
        eyebrow="About Us"
        title="A delivery studio for employers who need technology that holds up."
        description="Even Better Services exists to turn ambitious digital briefs into working systems — with clear ownership, sober timelines, and craft."
      />

      <section className="mx-auto max-w-6xl px-5 py-16 sm:px-8 sm:py-24">
        <div className="grid gap-12 lg:grid-cols-[1.1fr_0.9fr]">
          <Reveal>
            <div className="space-y-5 text-base leading-relaxed text-muted sm:text-lg">
              <p>
                We partner with employers who have outgrown experiments. Whether you need
                AI automation across operations, a vision system on the factory floor, a
                Shopify rebuild, or firmware for a connected product, we bring the same
                standard: ship something people can rely on.
              </p>
              <p>
                Based in Greater Manchester, we work across the UK and with remote teams
                internationally. Our sister brand, Positive Futures Training, focuses on
                CPD and e-learning — we focus on the technology stack that powers modern
                organisations.
              </p>
              <p>
                You get a single accountable partner across AI, software, IoT, and
                embedded — not a relay race of agencies.
              </p>
            </div>
          </Reveal>
          <Reveal delay={0.1}>
            <aside className="border-t border-line pt-6 lg:border-l lg:border-t-0 lg:pl-10 lg:pt-0">
              <p className="text-xs font-semibold uppercase tracking-[0.18em] text-muted">
                What we value
              </p>
              <ul className="mt-5 space-y-4 text-navy">
                {[
                  "Outcomes over theatre",
                  "Architecture you can hire against",
                  "Security and auditability by default",
                  "Handover that respects your team",
                ].map((item) => (
                  <li key={item} className="border-b border-line pb-4 font-medium">
                    {item}
                  </li>
                ))}
              </ul>
            </aside>
          </Reveal>
        </div>
      </section>

      <section className="border-y border-line bg-mist/40">
        <div className="mx-auto max-w-6xl px-5 py-16 sm:px-8 sm:py-20">
          <Reveal>
            <h2 className="font-[family-name:var(--font-display)] text-3xl font-bold text-navy sm:text-4xl">
              Ready to talk?
            </h2>
            <p className="mt-4 max-w-xl text-muted">
              Email {site.email} or send a structured enquiry via Contacts.
            </p>
            <Link
              href="/contact"
              className="mt-8 inline-flex rounded-full bg-navy px-6 py-3 text-sm font-semibold text-white transition hover:bg-navy-soft"
            >
              Contacts
            </Link>
          </Reveal>
        </div>
      </section>
    </div>
  );
}

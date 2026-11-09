import type { Metadata } from "next";
import { PageHero } from "@/components/PageHero";
import { Reveal } from "@/components/Reveal";
import { Stagger } from "@/components/Stagger";
import { site } from "@/content/site";

export const metadata: Metadata = {
  title: "Privacy",
  description: `Privacy information for ${site.name}.`,
};

const sections = [
  {
    title: "What we collect",
    body: "When you submit the contact form, we collect the details you provide — such as name, email, organisation, service interest, and message — so we can respond to your enquiry.",
  },
  {
    title: "How we use it",
    body: "Submissions are processed on our servers, stored for follow-up, and may be emailed to our team. We do not sell your personal data. We retain enquiry records only as long as needed for business follow-up and legitimate interest.",
  },
  {
    title: "Infrastructure",
    body: "This site may use essential hosting and analytics infrastructure provided by our deployment platform. Access is limited to people who need it to operate the service.",
  },
  {
    title: "Your questions",
    body: `For privacy questions, email ${site.email}. We will respond as promptly as we can.`,
  },
];

export default function PrivacyPage() {
  return (
    <div className="bg-ink">
      <PageHero
        eyebrow="Legal"
        title="Privacy"
        description="How we handle information you share through this website."
        compact
      />
      <section className="mx-auto max-w-3xl px-5 py-16 sm:px-8 sm:py-24">
        <Stagger className="space-y-10" stagger={0.08}>
          {sections.map((section, i) => (
            <Reveal key={section.title} delay={i * 0.04}>
              <article className="border-t border-white/10 pt-8">
                <p className="font-[family-name:var(--font-mono)] text-xs font-semibold uppercase tracking-[0.18em] text-green-bright">
                  {String(i + 1).padStart(2, "0")}
                </p>
                <h2 className="mt-3 font-[family-name:var(--font-display)] text-2xl font-bold text-white">
                  {section.title}
                </h2>
                <p className="mt-3 text-base leading-relaxed text-muted sm:text-lg">
                  {section.body.includes(site.email) ? (
                    <>
                      For privacy questions, email{" "}
                      <a
                        className="font-semibold text-green-bright underline decoration-green/40 underline-offset-4"
                        href={`mailto:${site.email}`}
                      >
                        {site.email}
                      </a>
                      . We will respond as promptly as we can.
                    </>
                  ) : (
                    section.body
                  )}
                </p>
              </article>
            </Reveal>
          ))}
        </Stagger>
        <p className="mt-12 font-[family-name:var(--font-mono)] text-xs text-muted">
          Last updated: November 2026
        </p>
      </section>
    </div>
  );
}

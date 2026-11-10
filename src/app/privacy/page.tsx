import type { Metadata } from "next";
import { PageHero } from "@/components/PageHero";
import { site } from "@/content/site";

export const metadata: Metadata = {
  title: "Privacy",
  description: `Privacy information for ${site.name}.`,
};

const sections = [
  {
    title: "What we collect",
    body: "When you submit the contact form, we collect the details you provide — such as name, email, phone, organisation, service interest and message — so we can respond to your enquiry.",
  },
  {
    title: "How we use it",
    body: "Submissions are processed on our servers, stored for follow-up, and may be emailed to our team. We do not sell your personal data.",
  },
  {
    title: "How long we keep it",
    body: "We keep enquiry records for as long as we need them to respond and to keep a note of the conversation. You can ask us to delete them when the enquiry is closed.",
  },
  {
    title: "Your questions",
    body: "email",
  },
];

export default function PrivacyPage() {
  return (
    <>
      <PageHero eyebrow="Legal" title="Privacy" description="How we handle the information you share with us." />
      <section className="shell max-w-3xl space-y-8 py-14">
        {sections.map((section, index) => (
          <article key={section.title} className="border-t border-line pt-7">
            <p className="text-xs font-bold tracking-[0.16em] text-teal">{String(index + 1).padStart(2, "0")}</p>
            <h2 className="display mt-2 text-3xl text-navy">{section.title}</h2>
            <p className="mt-3 leading-relaxed text-muted">
              {section.body === "email" ? (
                <>
                  For privacy questions, email{" "}
                  <a className="font-bold text-navy underline decoration-[#14b8a6] underline-offset-4" href={`mailto:${site.email}`}>
                    {site.email}
                  </a>
                  .
                </>
              ) : (
                section.body
              )}
            </p>
          </article>
        ))}
        <p className="text-sm text-muted">Last updated: November 2026</p>
      </section>
    </>
  );
}

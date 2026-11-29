import type { Metadata } from "next";
import { LegalSections } from "@/components/LegalSections";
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
    body: (
      <>
        For privacy questions, email{" "}
        <a className="link font-bold" href={`mailto:${site.email}`}>
          {site.email}
        </a>
        .
      </>
    ),
  },
];

export default function PrivacyPage() {
  return (
    <>
      <PageHero eyebrow="Legal" title="Privacy" description="How we handle the information you share with us." compact />
      <LegalSections sections={sections} updated="November 2026" />
    </>
  );
}

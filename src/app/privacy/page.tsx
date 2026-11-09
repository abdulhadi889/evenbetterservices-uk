import type { Metadata } from "next";
import { PageHero } from "@/components/PageHero";
import { site } from "@/content/site";

export const metadata: Metadata = {
  title: "Privacy",
  description: `Privacy information for ${site.name}.`,
};

export default function PrivacyPage() {
  return (
    <div className="atmosphere">
      <PageHero
        eyebrow="Legal"
        title="Privacy"
        description="How we handle information you share through this website."
      />
      <section className="mx-auto max-w-3xl space-y-5 px-5 py-16 text-base leading-relaxed text-muted sm:px-8 sm:py-24 sm:text-lg">
        <p>
          When you submit the contact form, we collect the details you provide (such as
          name, email, organisation, service interest, and message) so we can respond to
          your enquiry.
        </p>
        <p>
          Submissions are processed on our servers, stored for follow-up, and may be
          emailed to our team. We do not sell your personal data. We retain enquiry
          records only as long as needed for business follow-up and legitimate interest.
        </p>
        <p>
          This site may use essential hosting and analytics infrastructure provided by
          our deployment platform. For questions, email{" "}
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

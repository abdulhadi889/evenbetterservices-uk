import type { Metadata } from "next";
import { site } from "@/content/site";

export const metadata: Metadata = {
  title: "Privacy Policy",
  description: `Privacy Policy for ${site.name}.`,
};

export default function PrivacyPage() {
  return (
    <div className="bg-white">
      <section className="mx-auto max-w-3xl px-5 py-14 sm:px-8 sm:py-16">
        <h1 className="text-4xl font-bold text-navy">Privacy Policy</h1>
        <p className="mt-4 text-sm text-muted">Last updated: 10 November 2026</p>
        <div className="mt-8 space-y-4 text-[var(--text)]">
          <p>
            Even Better Services (“we”, “us”) respects your privacy. This notice explains how we
            handle information you share through evenbetterservices.uk.
          </p>
          <h2 className="pt-2 text-xl font-bold text-navy">Information we collect</h2>
          <p>
            When you use our contact form we collect your name, email address, phone number (if
            provided), service interest, and message. We also receive standard technical data such
            as browser type via normal website hosting logs.
          </p>
          <h2 className="pt-2 text-xl font-bold text-navy">How we use it</h2>
          <p>
            We use enquiry details only to respond to your request and improve our services. We do
            not sell your personal information.
          </p>
          <h2 className="pt-2 text-xl font-bold text-navy">Contact</h2>
          <p>
            Questions about this policy:{" "}
            <a className="font-medium text-navy hover:text-teal" href={`mailto:${site.email}`}>
              {site.email}
            </a>
            .
          </p>
        </div>
      </section>
    </div>
  );
}

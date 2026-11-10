import type { Metadata } from "next";
import { Button } from "@/components/Button";
import { aboutCopy, site } from "@/content/site";

export const metadata: Metadata = {
  title: "About",
  description: aboutCopy.paragraphs[0],
};

export default function AboutPage() {
  return (
    <div className="bg-white">
      <section className="border-b border-line">
        <div className="mx-auto max-w-6xl px-5 py-14 sm:px-8 sm:py-16">
          <p className="text-sm font-semibold uppercase tracking-[0.16em] text-teal">About</p>
          <h1 className="mt-3 max-w-3xl text-4xl font-bold text-navy sm:text-5xl">
            {aboutCopy.title}
          </h1>
          <div className="mt-6 max-w-3xl space-y-4 text-lg text-[var(--text)]">
            {aboutCopy.paragraphs.map((paragraph) => (
              <p key={paragraph}>{paragraph}</p>
            ))}
          </div>
        </div>
      </section>

      <section className="mx-auto max-w-6xl px-5 py-14 sm:px-8">
        <div className="grid gap-6 sm:grid-cols-3">
          {[
            { label: "Based in", value: site.location },
            { label: "Email", value: site.email, href: `mailto:${site.email}` },
            { label: "Phone", value: site.phone, href: site.phoneHref },
          ].map((item) => (
            <div key={item.label} className="rounded-2xl border border-line p-5 shadow-[0_8px_24px_rgba(0,0,0,0.08)]">
              <p className="text-xs font-semibold uppercase tracking-[0.14em] text-teal">{item.label}</p>
              {item.href ? (
                <a href={item.href} className="mt-2 block font-semibold text-navy hover:text-teal">
                  {item.value}
                </a>
              ) : (
                <p className="mt-2 font-semibold text-navy">{item.value}</p>
              )}
            </div>
          ))}
        </div>
        <div className="mt-10">
          <Button href="/contact">Get in touch</Button>
        </div>
      </section>
    </div>
  );
}

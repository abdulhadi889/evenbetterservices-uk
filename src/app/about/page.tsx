import type { Metadata } from "next";
import { Button } from "@/components/Button";
import { PageIntro } from "@/components/PageIntro";
import { Reveal, StaggerReveal } from "@/components/Reveal";
import { aboutCopy, site } from "@/content/site";

export const metadata: Metadata = {
  title: "About",
  description: aboutCopy.paragraphs[0],
};

export default function AboutPage() {
  return (
    <div className="bg-white">
      <PageIntro eyebrow="About" title={aboutCopy.title} tone="plain">
        <StaggerReveal className="mt-7 max-w-3xl space-y-4" stagger={0.1}>
          {aboutCopy.paragraphs.map((paragraph) => (
            <p key={paragraph} className="lede text-[var(--text)]">
              {paragraph}
            </p>
          ))}
        </StaggerReveal>
      </PageIntro>

      <section className="mx-auto max-w-6xl px-5 py-14 sm:px-8 sm:py-16">
        <StaggerReveal className="grid gap-6 sm:grid-cols-3" stagger={0.1}>
          {[
            { label: "Based in", value: site.location },
            { label: "Email", value: site.email, href: `mailto:${site.email}` },
            { label: "Phone", value: site.phone, href: site.phoneHref },
          ].map((item) => (
            <div
              key={item.label}
              className="rounded-2xl border border-line bg-white p-6 shadow-[0_8px_24px_rgba(0,0,0,0.08)] transition hover:-translate-y-1 hover:shadow-[0_12px_28px_rgba(0,0,0,0.08),0_0_24px_rgba(32,178,170,0.18)]"
            >
              <p className="text-[11px] font-semibold uppercase tracking-[0.18em] text-teal">
                {item.label}
              </p>
              {item.href ? (
                <a href={item.href} className="mt-3 block text-lg font-semibold tracking-tight text-navy hover:text-teal">
                  {item.value}
                </a>
              ) : (
                <p className="mt-3 text-lg font-semibold tracking-tight text-navy">{item.value}</p>
              )}
            </div>
          ))}
        </StaggerReveal>
        <Reveal className="mt-12">
          <Button href="/contact">Get in touch</Button>
        </Reveal>
      </section>
    </div>
  );
}

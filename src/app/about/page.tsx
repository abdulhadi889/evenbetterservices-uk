import type { Metadata } from "next";
import { Button } from "@/components/Button";
import { CtaBand } from "@/components/CtaBand";
import { PageHero } from "@/components/PageHero";
import { aboutCopy, site } from "@/content/site";

export const metadata: Metadata = {
  title: "About",
  description: aboutCopy.paragraphs[0],
};

const values = [
  { title: "Trust", copy: "Say what will happen, then do that. Families and operators should not have to chase an update." },
  { title: "Compliance", copy: "Care and training carry real duties. We treat standards as part of the work, not a footnote." },
  { title: "Value", copy: "Better quality should be reachable. Fees are scoped so you are not paying for work you did not ask for." },
  { title: "Person-centred", copy: "Residents, families, learners and staff come before the brochure. The plan should fit the people in it." },
];

export default function AboutPage() {
  return (
    <>
      <PageHero eyebrow="About" title={aboutCopy.title} description={site.tagline}>
        <div className="flex flex-wrap gap-3">
          <Button href="/contact">Get in touch</Button>
          <Button href="/services" variant="ghost">
            Our services
          </Button>
        </div>
      </PageHero>

      <section className="border-b border-line bg-white/70">
        <div className="shell grid grid-cols-2 gap-6 py-6 sm:grid-cols-4">
          {[
            ["Base", "Greater Manchester"],
            ["Reach", "United Kingdom"],
            ["Offer", "Nine services"],
            ["Phone", site.phone],
          ].map(([label, value]) => (
            <p key={label}>
              <span className="block text-xs font-bold uppercase tracking-[0.14em] text-teal">{label}</span>
              <span className="mt-1 block font-semibold text-navy">{value}</span>
            </p>
          ))}
        </div>
      </section>

      <section className="shell grid gap-10 py-16 lg:grid-cols-[1.1fr_0.9fr]">
        <div className="space-y-4 text-base leading-relaxed text-muted sm:text-lg">
          {aboutCopy.paragraphs.map((paragraph) => (
            <p key={paragraph}>{paragraph}</p>
          ))}
          <div className="flex flex-wrap gap-4 pt-2">
            <a className="font-bold text-teal" href={`mailto:${site.email}`}>
              {site.email}
            </a>
            <a className="font-bold text-navy" href={site.phoneHref}>
              {site.phone}
            </a>
          </div>
        </div>
        <aside className="rounded-3xl bg-[#9a3412] p-7 text-white">
          <p className="text-xs font-bold uppercase tracking-[0.16em] text-white/80">How we work</p>
          <p className="display mt-4 text-4xl">Listen, write it down, then deliver.</p>
          <p className="mt-4 text-sm leading-relaxed text-white/85">
            A first conversation is free of obligation. Paid work starts only after you have a written scope and fee.
          </p>
        </aside>
      </section>

      <section className="border-y border-line bg-white/60">
        <div className="shell py-16">
          <h2 className="display text-4xl text-navy sm:text-5xl">What guides the work.</h2>
          <div className="mt-8 grid gap-4 md:grid-cols-2">
            {values.map((item) => (
              <article key={item.title} className="rounded-3xl border border-line bg-white p-6">
                <h3 className="display text-3xl text-navy">{item.title}</h3>
                <p className="mt-2 text-sm leading-relaxed text-muted">{item.copy}</p>
              </article>
            ))}
          </div>
        </div>
      </section>

      <CtaBand
        title="Talk to the Greater Manchester team."
        description={`Email ${site.email} or call ${site.phone}.`}
        primaryLabel="Contact"
        secondaryHref="/services"
        secondaryLabel="Services"
      />
    </>
  );
}

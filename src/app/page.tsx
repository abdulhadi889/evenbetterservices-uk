import { Suspense } from "react";
import Link from "next/link";
import { ContactForm } from "@/components/ContactForm";
import { FaqAccordion } from "@/components/FaqAccordion";
import { ServiceGrid } from "@/components/ServiceGrid";
import { faqs } from "@/content/faqs";
import { services } from "@/content/services";
import { aboutCopy, homeIntro, site } from "@/content/site";

const paths = [
  {
    href: "https://evenbettertraining.co.uk/",
    title: "Train a team",
    copy: "CPD courses for carers, individuals and businesses.",
    accent: "#0e7c74",
    external: true,
  },
  {
    href: "/services/care-homes",
    title: "Steady a care service",
    copy: "Registration, compliance and person-centred practice.",
    accent: "#e23e73",
    external: false,
  },
  {
    href: "/services/holidays",
    title: "Plan a family trip",
    copy: "Halal-friendly holidays with safety and comfort first.",
    accent: "#e39b12",
    external: false,
  },
  {
    href: "/services/agency",
    title: "Find reliable people",
    copy: "Staffing, vetting and temporary-to-permanent placements.",
    accent: "#1f9d62",
    external: false,
  },
] as const;

const reasons = [
  { title: "One conversation", copy: "Nine services, one team. You do not have to retell the story to a different company." },
  { title: "Written before we start", copy: "Scope, timing and fee are confirmed in writing. No shared equipment tariff, no surprise add-ons." },
  { title: "Built for real duties", copy: "Care and training work respects compliance. Travel, staffing and utilities stay practical." },
  { title: "A person answers", copy: "Greater Manchester based, UK-wide. We reply within one working day." },
];

export default function HomePage() {
  return (
    <>
      <section className="hero-mesh">
        <div className="shell grid items-center gap-10 pb-16 pt-10 lg:grid-cols-[1.15fr_0.85fr] lg:pb-20 lg:pt-14">
          <div>
            <p className="eyebrow">{site.location}</p>
            <h1 className="display mt-4 max-w-3xl text-5xl text-navy sm:text-6xl lg:text-7xl">
              Better support, brought together.
            </h1>
            <div className="mt-6 max-w-xl space-y-4 text-base leading-relaxed text-muted sm:text-lg">
              {homeIntro.paragraphs.slice(0, 2).map((paragraph) => (
                <p key={paragraph}>{paragraph}</p>
              ))}
              <p>Choose a starting point, or open any service to see what is included and how to ask for a written quote.</p>
            </div>
            <div className="mt-8 flex flex-wrap gap-3">
              <Link href="/contact" className="btn inline-flex btn-brand">
                Start a conversation
              </Link>
              <Link href="/services" className="btn inline-flex btn-ghost">
                Browse services
              </Link>
            </div>
            <p className="mt-5 text-sm text-muted">
              Or call{" "}
              <a className="font-bold text-navy underline decoration-[#14b8a6] underline-offset-4" href={site.phoneHref}>
                {site.phone}
              </a>
            </p>
          </div>
          <aside className="panel relative overflow-hidden p-6 sm:p-7">
            <p className="text-xs font-bold uppercase tracking-[0.16em] text-teal">Start with the job in front of you</p>
            <ul className="mt-4 space-y-3">
              {paths.map((item) =>
                item.external ? (
                  <li key={item.title}>
                    <a
                      href={item.href}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="flex items-start gap-3 rounded-2xl bg-white p-4 transition hover:bg-[#f3fbfa]"
                    >
                      <span className="mt-1 h-8 w-1.5 rounded-full" style={{ background: item.accent }} aria-hidden />
                      <span>
                        <span className="block font-bold text-navy">{item.title}</span>
                        <span className="mt-1 block text-sm text-muted">{item.copy}</span>
                      </span>
                    </a>
                  </li>
                ) : (
                  <li key={item.title}>
                    <Link
                      href={item.href}
                      className="flex items-start gap-3 rounded-2xl bg-white p-4 transition hover:bg-[#fff8f3]"
                    >
                      <span className="mt-1 h-8 w-1.5 rounded-full" style={{ background: item.accent }} aria-hidden />
                      <span>
                        <span className="block font-bold text-navy">{item.title}</span>
                        <span className="mt-1 block text-sm text-muted">{item.copy}</span>
                      </span>
                    </Link>
                  </li>
                ),
              )}
            </ul>
          </aside>
        </div>
      </section>

      <section className="border-y border-line bg-white/70">
        <div className="shell grid grid-cols-2 gap-6 py-6 sm:grid-cols-4">
          {[
            ["09", "Services"],
            ["UK", "Coverage"],
            ["1 day", "Typical reply"],
            ["GM", "Home base"],
          ].map(([value, label]) => (
            <p key={label}>
              <span className="display block text-3xl text-navy">{value}</span>
              <span className="text-sm text-muted">{label}</span>
            </p>
          ))}
        </div>
      </section>

      <section className="shell py-16 sm:py-20" id="services">
        <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-end">
          <div>
            <p className="eyebrow">Services</p>
            <h2 className="display mt-3 max-w-xl text-4xl text-navy sm:text-5xl">Nine ways we can help.</h2>
          </div>
          <Link href="/services" className="text-sm font-bold text-navy underline decoration-[#14b8a6] underline-offset-4">
            See the full catalogue
          </Link>
        </div>
        <div className="mt-8">
          <ServiceGrid services={services} />
        </div>
      </section>

      <section className="band-navy">
        <div className="shell grid gap-10 py-16 lg:grid-cols-[0.8fr_1.2fr] lg:py-20">
          <div>
            <p className="text-xs font-bold uppercase tracking-[0.16em] text-[#7ee0d6]">Why people call</p>
            <h2 className="display mt-3 text-4xl text-white sm:text-5xl">Practical help, with the fee agreed first.</h2>
          </div>
          <ul className="grid gap-4 sm:grid-cols-2">
            {reasons.map((item, index) => (
              <li key={item.title} className="rounded-3xl border border-white/10 bg-white/5 p-5">
                <p className="text-xs font-bold tracking-[0.16em] text-[#ffb4a2]">0{index + 1}</p>
                <h3 className="mt-2 text-lg font-bold text-white">{item.title}</h3>
                <p className="mt-2 text-sm leading-relaxed text-white/75">{item.copy}</p>
              </li>
            ))}
          </ul>
        </div>
      </section>

      <section className="shell grid gap-10 py-16 lg:grid-cols-2 lg:py-20">
        <div>
          <p className="eyebrow">About</p>
          <h2 className="display mt-3 text-4xl text-navy sm:text-5xl">{aboutCopy.title}</h2>
          <div className="mt-5 space-y-4 text-base leading-relaxed text-muted">
            {aboutCopy.paragraphs.map((paragraph) => (
              <p key={paragraph}>{paragraph}</p>
            ))}
          </div>
          <Link href="/about" className="btn inline-flex btn-ghost mt-6">
            Read our story
          </Link>
        </div>
        <div className="grid gap-4">
          <article className="rounded-3xl bg-[#0a5c56] p-6 text-white">
            <p className="text-xs font-bold uppercase tracking-[0.16em] text-white/80">Pricing</p>
            <h3 className="display mt-3 text-3xl">Quoted to the work. Never a generic tariff.</h3>
            <p className="mt-3 text-sm leading-relaxed text-white/85">
              Training prices live with Even Better Training. Every other service gets a written fee for that brief before we begin.
            </p>
            <Link href="/pricing" className="btn mt-5 inline-flex bg-white text-navy hover:bg-[#fff1e6]">
              How fees work
            </Link>
          </article>
          <article className="rounded-3xl bg-[#e39b12] p-6 text-navy">
            <p className="text-xs font-bold uppercase tracking-[0.16em]">Sister brand</p>
            <h3 className="display mt-3 text-3xl">Courses sit with Even Better Training.</h3>
            <a
              href={site.sister.href}
              className="mt-4 inline-flex font-bold underline decoration-navy/40 underline-offset-4"
              target="_blank"
              rel="noopener noreferrer"
            >
              evenbettertraining.co.uk
            </a>
          </article>
        </div>
      </section>

      <section className="border-y border-line bg-white/60">
        <div className="shell grid gap-8 py-16 lg:grid-cols-[0.7fr_1.3fr]">
          <div>
            <p className="eyebrow">FAQs</p>
            <h2 className="display mt-3 text-4xl text-navy">Questions we hear first.</h2>
            <Link href="/faqs" className="mt-4 inline-flex text-sm font-bold text-navy underline decoration-[#14b8a6] underline-offset-4">
              All answers
            </Link>
          </div>
          <FaqAccordion items={faqs.slice(0, 4)} />
        </div>
      </section>

      <section id="contact" className="shell grid gap-10 py-16 lg:grid-cols-[0.8fr_1.2fr] lg:py-20">
        <div>
          <p className="eyebrow">Contact</p>
          <h2 className="display mt-3 text-4xl text-navy sm:text-5xl">Tell us what better looks like.</h2>
          <p className="mt-4 text-base leading-relaxed text-muted">
            Have a question or want to know more? We would love to hear from you.
          </p>
          <ul className="mt-6 space-y-3 text-base">
            <li className="font-semibold text-navy">{site.location}</li>
            <li>
              <a className="font-semibold text-navy underline decoration-[#14b8a6] underline-offset-4" href={`mailto:${site.email}`}>
                {site.email}
              </a>
            </li>
            <li>
              <a className="font-semibold text-navy underline decoration-[#14b8a6] underline-offset-4" href={site.phoneHref}>
                {site.phone}
              </a>
            </li>
          </ul>
        </div>
        <Suspense fallback={<div className="panel p-8 text-sm text-muted">Loading form…</div>}>
          <ContactForm />
        </Suspense>
      </section>
    </>
  );
}

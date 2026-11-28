import { Suspense } from "react";
import dynamic from "next/dynamic";
import { ContactForm } from "@/components/ContactForm";
import { FadeIn } from "@/components/FadeIn";
import { HeroStage } from "@/components/HeroStage";
import { HomeIntro } from "@/components/HomeIntro";
import { ServiceGrid } from "@/components/ServiceGrid";
import { aboutCopy, homeIntro, site } from "@/content/site";
import { coreServices } from "@/content/services";

const ProductsSection = dynamic(
  () => import("@/components/ProductsSection").then((mod) => mod.ProductsSection),
  { ssr: true },
);

export default function HomePage() {
  const [lead, ...rest] = homeIntro.paragraphs;

  return (
    <>
      <HeroStage lead={lead} />

      <section id="services" className="services-board border-t border-white/10">
        <div className="mx-auto max-w-6xl px-5 py-14 sm:px-8 sm:py-16">
          <FadeIn className="max-w-2xl">
            <p className="text-sm font-medium text-[#ff7a18]">Main services</p>
            <h2 className="display mt-3 text-4xl text-[#f4f1ea] sm:text-5xl">How we can help</h2>
            <p className="mt-4 text-base leading-relaxed text-[#c3ccc8]">
              Training, care, business, travel, staffing and utilities — open a box for the full detail.
            </p>
          </FadeIn>
          <div className="mt-10">
            <ServiceGrid services={coreServices} />
          </div>
        </div>
      </section>

      <HomeIntro paragraphs={rest} />
      <ProductsSection />

      <section id="about">
        <div className="blend-shell">
          <FadeIn className="mx-auto grid max-w-6xl gap-8 px-5 py-16 sm:px-8 lg:grid-cols-2 lg:py-20">
            <h2 className="display text-4xl text-[#f4f1ea] sm:text-5xl">{aboutCopy.title}</h2>
            <div className="space-y-4 text-base leading-relaxed text-[#d5dbd8] sm:text-lg">
              {aboutCopy.paragraphs.map((paragraph) => (
                <p key={paragraph}>{paragraph}</p>
              ))}
            </div>
          </FadeIn>
        </div>
      </section>

      <section id="contact" className="px-5 py-16 sm:px-8 sm:py-20">
        <FadeIn className="mx-auto grid max-w-6xl gap-10 lg:grid-cols-[0.82fr_1.18fr] lg:items-start">
          <div>
            <p className="text-sm text-[#e4d2b0]">Contact</p>
            <h2 className="display mt-3 text-4xl text-[#f4f1ea] sm:text-5xl">Get In Touch</h2>
            <p className="mt-4 max-w-md text-base leading-relaxed text-[#c3ccc8]">
              Tell us about a digital product, a service you need, or anything else — we would love to hear from you.
            </p>
            <ul className="mt-8 space-y-5 text-sm">
              <li>
                <p className="text-xs text-[#e4d2b0]">Location</p>
                <p className="mt-1 text-base text-white">{site.location}</p>
              </li>
              <li>
                <p className="text-xs text-[#e4d2b0]">Email</p>
                <a className="mt-1 inline-block text-base text-white underline decoration-white/30 underline-offset-4 hover:decoration-white" href={`mailto:${site.email}`}>
                  {site.email}
                </a>
              </li>
              <li>
                <p className="text-xs text-[#e4d2b0]">Phone</p>
                <a className="mt-1 inline-block text-base text-white underline decoration-white/30 underline-offset-4 hover:decoration-white" href={site.phoneHref}>
                  {site.phone}
                </a>
              </li>
            </ul>
          </div>
          <Suspense fallback={<div className="premium-card p-8 text-sm text-[#c3ccc8]">Loading form…</div>}>
            <ContactForm />
          </Suspense>
        </FadeIn>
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

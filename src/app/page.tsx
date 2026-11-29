import { Suspense } from "react";
import { ContactForm } from "@/components/ContactForm";
import { FadeIn } from "@/components/FadeIn";
import { HeroStage } from "@/components/HeroStage";
import { HomeIntro } from "@/components/HomeIntro";
import { ProductsSection } from "@/components/ProductsSection";
import { ServiceCatalog } from "@/components/ServiceCatalog";
import { services } from "@/content/services";
import { aboutCopy, homeIntro, site } from "@/content/site";
import { studioDigitalProducts } from "@/content/studio";

const contactFacts = [
  { label: "Location", value: site.location },
  { label: "Email", value: site.email, href: `mailto:${site.email}` },
  { label: "Phone", value: site.phone, href: site.phoneHref },
];

export default function HomePage() {
  return (
    <>
      <HeroStage />

      <section id="services" className="section scroll-mt-20">
        <div className="shell">
          <ServiceCatalog />
        </div>
      </section>

      <div className="divider" />
      <HomeIntro paragraph={homeIntro.paragraphs[1]} />
      <div className="divider" />
      <ProductsSection />

      <section id="about" className="section">
        <div className="shell">
          <FadeIn className="card grid gap-10 overflow-hidden p-7 sm:p-12 lg:grid-cols-[0.9fr_1.1fr]">
            <div>
              <p className="eyebrow">About us</p>
              <h2 className="display mt-4 text-4xl sm:text-5xl">
                One trusted team. <span className="text-gradient">Many ways to help.</span>
              </h2>
              <div className="mt-8 grid grid-cols-3 gap-3">
                {[
                  [String(services.length), "Services"],
                  [String(studioDigitalProducts.length), "Digital products"],
                  ["UK", "Wide support"],
                ].map(([value, label]) => (
                  <div key={label} className="rounded-2xl border border-line bg-night/50 p-4 text-center">
                    <p className="text-gradient text-3xl font-extrabold">{value}</p>
                    <p className="mt-1 text-xs font-semibold text-muted">{label}</p>
                  </div>
                ))}
              </div>
            </div>
            <div className="space-y-4 text-base leading-relaxed text-soft sm:text-lg">
              {aboutCopy.paragraphs.map((paragraph) => (
                <p key={paragraph}>{paragraph}</p>
              ))}
            </div>
          </FadeIn>
        </div>
      </section>

      <section id="contact" className="section section-glow scroll-mt-20">
        <FadeIn className="shell grid gap-10 lg:grid-cols-[0.82fr_1.18fr] lg:items-start">
          <div>
            <p className="eyebrow is-orange">Contact</p>
            <h2 className="display mt-4 text-4xl sm:text-5xl">
              Let&apos;s make it <span className="text-gradient">even better.</span>
            </h2>
            <p className="lead mt-4 max-w-md">
              Tell us about a digital product, a service you need, or anything else — we would love to hear from you.
            </p>
            <ul className="mt-8 space-y-3">
              {contactFacts.map((fact) => (
                <li key={fact.label} className="card px-5 py-4">
                  <p className="text-xs font-bold uppercase tracking-[0.16em] text-teal">{fact.label}</p>
                  {fact.href ? (
                    <a className="link mt-1 inline-block text-base font-semibold" href={fact.href}>
                      {fact.value}
                    </a>
                  ) : (
                    <p className="mt-1 text-base font-semibold text-white">{fact.value}</p>
                  )}
                </li>
              ))}
            </ul>
          </div>
          <Suspense fallback={<div className="card p-8 text-sm text-muted">Loading form…</div>}>
            <ContactForm />
          </Suspense>
        </FadeIn>
      </section>
    </>
  );
}

import { Suspense } from "react";
import { ContactForm } from "@/components/ContactForm";
import { ServiceGrid } from "@/components/ServiceGrid";
import { aboutCopy, homeIntro, site } from "@/content/site";
import { services } from "@/content/services";

export default function HomePage() {
  return (
    <>
      <section className="bg-white">
        <div className="mx-auto max-w-6xl px-5 pb-8 pt-32 sm:px-8 sm:pt-36">
          <p className="text-sm font-semibold tracking-wide text-[#20B2AA]">{site.domain}</p>
          <h1 className="mt-3 max-w-3xl text-4xl font-bold tracking-tight text-[#0A2540] sm:text-5xl">
            {homeIntro.title}
          </h1>
          <div className="mt-5 max-w-3xl space-y-4 text-base leading-relaxed text-[#333333] sm:text-lg">
            {homeIntro.paragraphs.map((paragraph) => (
              <p key={paragraph}>{paragraph}</p>
            ))}
          </div>
        </div>
      </section>

      <section id="services" className="bg-[#f7fbfb]">
        <div className="mx-auto max-w-6xl px-5 py-14 sm:px-8 sm:py-16">
          <h2 className="text-3xl font-bold tracking-tight text-[#0A2540] sm:text-4xl">
            How we can help
          </h2>
          <p className="mt-3 max-w-2xl text-[#333333]">
            Nine services, one trusted team. Click any box to read the full description.
          </p>
          <div className="mt-8">
            <ServiceGrid services={services} />
          </div>
        </div>
      </section>

      <section id="about" className="bg-white">
        <div className="mx-auto grid max-w-6xl gap-8 px-5 py-16 sm:px-8 lg:grid-cols-[0.8fr_1.2fr] lg:items-start">
          <h2 className="text-3xl font-bold tracking-tight text-[#0A2540] sm:text-4xl">
            {aboutCopy.title}
          </h2>
          <div className="space-y-4 text-base leading-relaxed text-[#333333] sm:text-lg">
            {aboutCopy.paragraphs.map((paragraph) => (
              <p key={paragraph}>{paragraph}</p>
            ))}
          </div>
        </div>
      </section>

      <section id="contact" className="border-t border-line bg-[#f7fbfb]">
        <div className="mx-auto grid max-w-6xl gap-10 px-5 py-16 sm:px-8 lg:grid-cols-[0.85fr_1.15fr]">
          <div>
            <h2 className="text-3xl font-bold tracking-tight text-[#0A2540] sm:text-4xl">
              Get In Touch
            </h2>
            <p className="mt-3 max-w-md text-base leading-relaxed text-[#333333]">
              Have a question or want to know more? We’d love to hear from you.
            </p>
            <ul className="mt-8 space-y-3 text-base text-[#333333]">
              <li>📍 {site.location}</li>
              <li>
                📧{" "}
                <a className="font-semibold text-[#0A2540] hover:text-[#20B2AA]" href={`mailto:${site.email}`}>
                  {site.email}
                </a>
              </li>
              <li>
                📞{" "}
                <a className="font-semibold text-[#0A2540] hover:text-[#20B2AA]" href={site.phoneHref}>
                  {site.phone}
                </a>
              </li>
            </ul>
          </div>
          <Suspense fallback={<div className="rounded-2xl bg-white p-8 text-sm text-[#333333]">Loading form…</div>}>
            <ContactForm />
          </Suspense>
        </div>
      </section>
    </>
  );
}

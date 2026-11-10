import Link from "next/link";
import { Button } from "@/components/Button";
import { ServiceGrid } from "@/components/ServiceGrid";
import { aboutCopy, contactCopy, homeIntro, site } from "@/content/site";

export default function HomePage() {
  return (
    <div className="bg-white">
      <section className="relative overflow-hidden border-b border-line">
        <div
          aria-hidden
          className="pointer-events-none absolute inset-0"
          style={{
            background:
              "radial-gradient(ellipse 60% 50% at 85% 10%, rgba(32,178,170,0.14), transparent 55%), radial-gradient(ellipse 45% 40% at 5% 90%, rgba(10,37,64,0.08), transparent 50%)",
          }}
        />
        <div className="relative mx-auto max-w-6xl px-5 py-16 sm:px-8 sm:py-24">
          <p className="text-sm font-semibold uppercase tracking-[0.16em] text-teal">
            {site.domain}
          </p>
          <h1 className="mt-4 max-w-3xl text-4xl font-bold text-navy sm:text-5xl">
            {homeIntro.title}
          </h1>
          <div className="mt-6 max-w-3xl space-y-4 text-base text-[var(--text)] sm:text-lg">
            {homeIntro.paragraphs.map((paragraph) => (
              <p key={paragraph}>{paragraph}</p>
            ))}
          </div>
          <div className="mt-8 flex flex-wrap gap-3">
            <Button href="/services">Explore services</Button>
            <Button href="/contact" variant="secondary">
              Get in touch
            </Button>
          </div>
        </div>
      </section>

      <section id="services" className="mx-auto max-w-6xl px-5 py-16 sm:px-8 sm:py-20">
        <div className="mb-10 max-w-2xl">
          <h2 className="text-3xl font-bold text-navy sm:text-4xl">Our services</h2>
          <p className="mt-3 text-[var(--text)]">
            Click any box below to find out more about how we can help you.
          </p>
        </div>
        <ServiceGrid />
      </section>

      <section id="about" className="border-y border-line bg-[color-mix(in_srgb,var(--teal)_6%,white)]">
        <div className="mx-auto max-w-6xl px-5 py-16 sm:px-8 sm:py-20">
          <h2 className="text-3xl font-bold text-navy sm:text-4xl">{aboutCopy.title}</h2>
          <div className="mt-6 max-w-3xl space-y-4 text-[var(--text)]">
            {aboutCopy.paragraphs.map((paragraph) => (
              <p key={paragraph}>{paragraph}</p>
            ))}
          </div>
          <div className="mt-8">
            <Link href="/about" className="font-semibold text-navy hover:text-teal">
              Learn more about us →
            </Link>
          </div>
        </div>
      </section>

      <section className="mx-auto max-w-6xl px-5 py-16 sm:px-8 sm:py-20">
        <div className="rounded-2xl bg-navy px-6 py-10 text-white sm:px-10">
          <h2 className="text-3xl font-bold text-white">{contactCopy.title}</h2>
          <p className="mt-3 max-w-2xl text-white/80">{contactCopy.intro}</p>
          <div className="mt-6 flex flex-wrap gap-3">
            <Button href="/contact" className="!bg-teal hover:!bg-teal-hover">
              Contact us
            </Button>
            <a href={site.phoneHref} className="btn-primary !bg-white !text-navy hover:!bg-teal hover:!text-white">
              Call {site.phone}
            </a>
          </div>
        </div>
      </section>
    </div>
  );
}

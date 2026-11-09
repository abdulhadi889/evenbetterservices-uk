import Link from "next/link";
import { HeroCanvas } from "@/components/HeroCanvas";
import { Reveal } from "@/components/Reveal";
import { SectionHeading } from "@/components/SectionHeading";
import { services } from "@/content/services";
import { site } from "@/content/site";

const preview = services.slice(0, 6);

export default function HomePage() {
  return (
    <div className="atmosphere">
      <section className="relative isolate min-h-[100svh] overflow-hidden bg-ink text-white">
        <div
          aria-hidden
          className="pointer-events-none absolute inset-0"
          style={{
            background:
              "radial-gradient(ellipse 70% 55% at 78% 18%, rgba(43,182,115,0.26), transparent 55%), radial-gradient(ellipse 50% 40% at 12% 82%, rgba(12,28,52,0.95), transparent 60%), linear-gradient(160deg, #060d16 0%, #0b1f3a 45%, #07111f 100%)",
          }}
        />
        <div
          aria-hidden
          className="pointer-events-none absolute inset-0 opacity-[0.11]"
          style={{
            backgroundImage:
              "linear-gradient(rgba(255,255,255,0.08) 1px, transparent 1px), linear-gradient(90deg, rgba(255,255,255,0.08) 1px, transparent 1px)",
            backgroundSize: "52px 52px",
          }}
        />
        <HeroCanvas />

        <div className="relative mx-auto flex min-h-[100svh] max-w-6xl flex-col justify-end px-5 pb-16 pt-28 sm:px-8 sm:pb-20 lg:justify-center lg:pb-24">
          <div className="max-w-3xl">
            <p className="font-[family-name:var(--font-display)] text-sm font-semibold uppercase tracking-[0.22em] text-green-bright">
              {site.name}
            </p>
            <h1 className="mt-5 font-[family-name:var(--font-display)] text-4xl font-extrabold leading-[1.05] tracking-tight sm:text-6xl lg:text-7xl">
              Technology partners for employers who ship.
            </h1>
            <p className="mt-6 max-w-xl text-base leading-relaxed text-white/75 sm:text-lg">
              AI automation, computer vision, apps, IoT, and edge systems — delivered
              with production discipline from Greater Manchester to the wider UK.
            </p>
            <div className="mt-8 flex flex-wrap gap-3">
              <Link
                href="/services"
                className="rounded-full bg-green px-6 py-3 text-sm font-semibold text-white transition hover:bg-green-bright"
              >
                Our Services
              </Link>
              <Link
                href="/contact"
                className="rounded-full border border-white/25 bg-white/5 px-6 py-3 text-sm font-semibold text-white backdrop-blur transition hover:bg-white/10"
              >
                Contacts
              </Link>
            </div>
          </div>
        </div>
      </section>

      <section className="border-b border-line bg-mist/50">
        <div className="mx-auto grid max-w-6xl gap-8 px-5 py-10 sm:grid-cols-3 sm:px-8">
          {[
            { label: "Delivery focus", value: "Production systems" },
            { label: "Core offers", value: "10 tech services" },
            { label: "Base", value: "Greater Manchester, UK" },
          ].map((item) => (
            <div key={item.label}>
              <p className="text-xs font-semibold uppercase tracking-[0.18em] text-muted">
                {item.label}
              </p>
              <p className="mt-2 font-[family-name:var(--font-display)] text-xl font-bold text-navy">
                {item.value}
              </p>
            </div>
          ))}
        </div>
      </section>

      <section className="mx-auto max-w-6xl px-5 py-20 sm:px-8 sm:py-28">
        <Reveal>
          <SectionHeading
            eyebrow="Our Services"
            title="Ten capabilities. One accountable team."
            description="From AI agents to firmware, we cover the stack employers need when digital products leave the slide deck."
          />
        </Reveal>
        <div className="mt-12 grid gap-x-8 gap-y-10 md:grid-cols-2">
          {preview.map((service, index) => (
            <Reveal key={service.slug} delay={index * 0.05}>
              <article className="border-t border-line pt-6 transition hover:border-green">
                <div className="flex items-baseline justify-between gap-4">
                  <p className="service-index text-xs font-semibold uppercase tracking-[0.16em] text-muted">
                    {String(index + 1).padStart(2, "0")}
                  </p>
                  <span
                    className="h-1.5 w-1.5 rounded-full"
                    style={{ background: service.accent }}
                    aria-hidden
                  />
                </div>
                <h3 className="mt-3 font-[family-name:var(--font-display)] text-2xl font-bold text-navy">
                  <Link href={`/services/${service.slug}`} className="hover:text-green">
                    {service.name}
                  </Link>
                </h3>
                <p className="mt-3 max-w-xl text-base leading-relaxed text-muted">
                  {service.short}
                </p>
              </article>
            </Reveal>
          ))}
        </div>
        <Reveal>
          <div className="mt-12">
            <Link
              href="/services"
              className="inline-flex text-sm font-semibold text-navy underline decoration-green/40 underline-offset-4 transition hover:decoration-green"
            >
              View all services
            </Link>
          </div>
        </Reveal>
      </section>

      <section className="bg-ink text-white">
        <div className="mx-auto grid max-w-6xl gap-12 px-5 py-20 sm:px-8 sm:py-28 lg:grid-cols-[0.9fr_1.1fr]">
          <Reveal>
            <SectionHeading
              tone="dark"
              eyebrow="How we work"
              title="Discovery, build, and handover without the fog."
            />
          </Reveal>
          <ol className="space-y-8">
            {[
              {
                step: "01",
                title: "Frame the outcome",
                copy: "We clarify users, constraints, and success metrics before writing a line of production code.",
              },
              {
                step: "02",
                title: "Ship in visible increments",
                copy: "Milestones you can demo. Architecture that survives the next hire, not just the next sprint.",
              },
              {
                step: "03",
                title: "Operate and improve",
                copy: "Monitoring, docs, and a clear path to iterate — so the system keeps earning its place.",
              },
            ].map((item, i) => (
              <Reveal key={item.step} delay={i * 0.08}>
                <li className="grid grid-cols-[auto_1fr] gap-5 border-t border-white/10 pt-6">
                  <span className="font-[family-name:var(--font-display)] text-2xl font-bold text-green-bright">
                    {item.step}
                  </span>
                  <div>
                    <h3 className="text-xl font-semibold">{item.title}</h3>
                    <p className="mt-2 text-white/70">{item.copy}</p>
                  </div>
                </li>
              </Reveal>
            ))}
          </ol>
        </div>
      </section>

      <section className="mx-auto max-w-6xl px-5 py-20 sm:px-8 sm:py-28">
        <Reveal>
          <div className="grid gap-8 lg:grid-cols-[1.1fr_0.9fr] lg:items-end">
            <div>
              <SectionHeading
                eyebrow="Next step"
                title="Tell us what you need to build."
                description="Share the outcome, timeline, and constraints. We reply within one working day."
              />
            </div>
            <div className="flex flex-wrap gap-3 lg:justify-end">
              <Link
                href="/contact"
                className="rounded-full bg-navy px-6 py-3 text-sm font-semibold text-white transition hover:bg-navy-soft"
              >
                Open Contacts
              </Link>
              <Link
                href="/about"
                className="rounded-full border border-line px-6 py-3 text-sm font-semibold text-navy transition hover:border-green"
              >
                About Us
              </Link>
            </div>
          </div>
        </Reveal>
      </section>
    </div>
  );
}

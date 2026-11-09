const services = [
  {
    name: "Workforce training packages",
    price: "from £49 / learner",
    blurb:
      "Ready-to-run CPD and skills programmes for care, childcare, and employability teams across Greater Manchester and the wider UK.",
  },
  {
    name: "Employer onboarding support",
    price: "from £299 / month",
    blurb:
      "Structured induction, compliance checklists, and manager toolkits so new staff start productive and stay longer.",
  },
  {
    name: "Recruitment & placement desk",
    price: "custom quote",
    blurb:
      "Job-ready candidate pipelines for care providers, training partners, and local employers who need reliable hires fast.",
  },
  {
    name: "Compliance & safeguarding reviews",
    price: "from £450",
    blurb:
      "Practical audits, policy refresh, and staff briefings that keep your organisation audit-ready without the jargon.",
  },
];

const proofs = [
  { label: "UK-focused delivery", value: "Greater Manchester first" },
  { label: "Service model", value: "Package or retainer" },
  { label: "Typical start", value: "Within 5 working days" },
];

export default function Home() {
  return (
    <div className="min-h-full bg-paper text-ink">
      <header className="absolute inset-x-0 top-0 z-20">
        <div className="mx-auto flex max-w-6xl items-center justify-between px-5 py-5 sm:px-8">
          <a href="/" className="font-[family-name:var(--font-display)] text-lg font-bold tracking-tight text-white sm:text-xl">
            Even Better Services
          </a>
          <nav className="hidden items-center gap-8 text-sm text-white/80 md:flex">
            <a href="#services" className="transition hover:text-white">
              Services
            </a>
            <a href="#how" className="transition hover:text-white">
              How it works
            </a>
            <a href="#contact" className="transition hover:text-white">
              Contact
            </a>
          </nav>
          <a
            href="#contact"
            className="rounded-full bg-green px-4 py-2 text-sm font-semibold text-white transition hover:bg-green-bright"
          >
            Get a quote
          </a>
        </div>
      </header>

      <main>
        <section className="relative isolate min-h-[100svh] overflow-hidden bg-navy text-white">
          <div
            aria-hidden
            className="animate-drift pointer-events-none absolute inset-0 opacity-70"
            style={{
              background:
                "radial-gradient(ellipse 70% 55% at 80% 20%, rgba(43,182,115,0.28), transparent 55%), radial-gradient(ellipse 50% 40% at 15% 80%, rgba(20,49,86,0.9), transparent 60%), linear-gradient(160deg, #0b1f3a 0%, #102847 45%, #0b1f3a 100%)",
            }}
          />
          <div
            aria-hidden
            className="pointer-events-none absolute inset-0 opacity-[0.12]"
            style={{
              backgroundImage:
                "linear-gradient(rgba(255,255,255,0.08) 1px, transparent 1px), linear-gradient(90deg, rgba(255,255,255,0.08) 1px, transparent 1px)",
              backgroundSize: "48px 48px",
            }}
          />

          <div className="relative mx-auto flex min-h-[100svh] max-w-6xl flex-col justify-end px-5 pb-16 pt-28 sm:px-8 sm:pb-20 lg:justify-center lg:pb-24">
            <div className="grid items-end gap-12 lg:grid-cols-[1.15fr_0.85fr]">
              <div>
                <p className="animate-rise font-[family-name:var(--font-display)] text-sm font-semibold uppercase tracking-[0.22em] text-green-bright">
                  Even Better Services
                </p>
                <h1 className="animate-rise-delay-1 mt-5 max-w-3xl font-[family-name:var(--font-display)] text-4xl font-extrabold leading-[1.05] tracking-tight sm:text-6xl lg:text-7xl">
                  Practical UK services that help employers grow.
                </h1>
                <p className="animate-rise-delay-2 mt-6 max-w-xl text-base leading-relaxed text-white/75 sm:text-lg">
                  Training packages, recruitment support, and compliance services built for UK care,
                  childcare, and employability organisations.
                </p>
                <div className="animate-rise-delay-2 mt-8 flex flex-wrap gap-3">
                  <a
                    href="#services"
                    className="rounded-full bg-green px-6 py-3 text-sm font-semibold text-white transition hover:bg-green-bright"
                  >
                    Browse services
                  </a>
                  <a
                    href="#contact"
                    className="rounded-full border border-white/25 bg-white/5 px-6 py-3 text-sm font-semibold text-white backdrop-blur transition hover:bg-white/10"
                  >
                    Talk to us
                  </a>
                </div>
              </div>

              <div aria-hidden className="hidden lg:block">
                <div className="relative h-72 overflow-hidden rounded-[2rem] border border-white/10 bg-white/5 p-6 backdrop-blur-sm">
                  <div className="flex h-full items-end gap-3">
                    {[38, 52, 44, 68, 61, 84, 76].map((h, i) => (
                      <div
                        key={h}
                        className="chart-bar flex-1 rounded-t-lg bg-gradient-to-t from-green to-green-bright"
                        style={{ height: `${h}%`, animationDelay: `${0.15 * i}s` }}
                      />
                    ))}
                  </div>
                  <div className="absolute left-6 top-6 text-sm text-white/70">
                    Growth outcomes for UK employers
                  </div>
                </div>
              </div>
            </div>
          </div>
        </section>

        <section className="border-b border-line bg-mist/60">
          <div className="mx-auto grid max-w-6xl gap-8 px-5 py-10 sm:grid-cols-3 sm:px-8">
            {proofs.map((item) => (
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

        <section id="services" className="mx-auto max-w-6xl px-5 py-20 sm:px-8 sm:py-28">
          <div className="max-w-2xl">
            <p className="text-sm font-semibold uppercase tracking-[0.18em] text-green">
              Products & packages
            </p>
            <h2 className="mt-3 font-[family-name:var(--font-display)] text-3xl font-bold tracking-tight text-navy sm:text-5xl">
              Services you can buy and put to work.
            </h2>
            <p className="mt-4 text-base leading-relaxed text-muted sm:text-lg">
              Simple commercial packages for UK organisations that need results without a long
              consulting project.
            </p>
          </div>

          <div className="mt-12 grid gap-6 md:grid-cols-2">
            {services.map((service) => (
              <article
                key={service.name}
                className="border-t border-line pt-6 transition hover:border-green"
              >
                <div className="flex flex-wrap items-baseline justify-between gap-3">
                  <h3 className="font-[family-name:var(--font-display)] text-2xl font-bold text-navy">
                    {service.name}
                  </h3>
                  <p className="text-sm font-semibold text-green">{service.price}</p>
                </div>
                <p className="mt-3 max-w-xl text-base leading-relaxed text-muted">{service.blurb}</p>
                <a
                  href="#contact"
                  className="mt-5 inline-flex text-sm font-semibold text-navy underline decoration-green/40 underline-offset-4 transition hover:decoration-green"
                >
                  Request this service
                </a>
              </article>
            ))}
          </div>
        </section>

        <section id="how" className="bg-navy text-white">
          <div className="mx-auto grid max-w-6xl gap-12 px-5 py-20 sm:px-8 sm:py-28 lg:grid-cols-[0.9fr_1.1fr]">
            <div>
              <p className="text-sm font-semibold uppercase tracking-[0.18em] text-green-bright">
                How it works
              </p>
              <h2 className="mt-3 font-[family-name:var(--font-display)] text-3xl font-bold tracking-tight sm:text-5xl">
                From enquiry to delivery in three steps.
              </h2>
            </div>
            <ol className="space-y-8">
              {[
                {
                  step: "01",
                  title: "Tell us what you need",
                  copy: "Share headcount, sector, and timeline. We map the right package for your UK operation.",
                },
                {
                  step: "02",
                  title: "Confirm scope & price",
                  copy: "You get a clear quote, start date, and deliverables — no vague retainers unless you want one.",
                },
                {
                  step: "03",
                  title: "We deliver & report",
                  copy: "Training goes live, candidates are introduced, or compliance work lands with a simple summary.",
                },
              ].map((item) => (
                <li key={item.step} className="grid grid-cols-[auto_1fr] gap-5 border-t border-white/10 pt-6">
                  <span className="font-[family-name:var(--font-display)] text-2xl font-bold text-green-bright">
                    {item.step}
                  </span>
                  <div>
                    <h3 className="text-xl font-semibold">{item.title}</h3>
                    <p className="mt-2 text-white/70">{item.copy}</p>
                  </div>
                </li>
              ))}
            </ol>
          </div>
        </section>

        <section id="contact" className="mx-auto max-w-6xl px-5 py-20 sm:px-8 sm:py-28">
          <div className="grid gap-12 lg:grid-cols-[1fr_0.9fr] lg:items-end">
            <div>
              <p className="text-sm font-semibold uppercase tracking-[0.18em] text-green">
                Contact
              </p>
              <h2 className="mt-3 font-[family-name:var(--font-display)] text-3xl font-bold tracking-tight text-navy sm:text-5xl">
                Ready to buy a service package?
              </h2>
              <p className="mt-4 max-w-xl text-base leading-relaxed text-muted sm:text-lg">
                Email us with your organisation, location, and the service you need. We reply within
                one working day.
              </p>
              <div className="mt-8 space-y-3 text-base">
                <p>
                  <span className="text-muted">Email</span>
                  <br />
                  <a
                    className="font-semibold text-navy underline decoration-green/40 underline-offset-4"
                    href="mailto:hello@evenbetterservices.uk"
                  >
                    hello@evenbetterservices.uk
                  </a>
                </p>
                <p>
                  <span className="text-muted">Based in</span>
                  <br />
                  <span className="font-semibold text-navy">Greater Manchester, United Kingdom</span>
                </p>
              </div>
            </div>

            <form
              className="space-y-4 border border-line bg-white p-6 sm:p-8"
              action="mailto:hello@evenbetterservices.uk"
              method="post"
              encType="text/plain"
            >
              <label className="block text-sm font-medium text-navy">
                Full name
                <input
                  required
                  name="name"
                  className="mt-2 w-full border border-line bg-paper px-4 py-3 outline-none transition focus:border-green"
                  placeholder="Alex Morgan"
                />
              </label>
              <label className="block text-sm font-medium text-navy">
                Work email
                <input
                  required
                  type="email"
                  name="email"
                  className="mt-2 w-full border border-line bg-paper px-4 py-3 outline-none transition focus:border-green"
                  placeholder="alex@company.co.uk"
                />
              </label>
              <label className="block text-sm font-medium text-navy">
                Service interest
                <select
                  name="service"
                  className="mt-2 w-full border border-line bg-paper px-4 py-3 outline-none transition focus:border-green"
                  defaultValue="Workforce training packages"
                >
                  {services.map((service) => (
                    <option key={service.name}>{service.name}</option>
                  ))}
                </select>
              </label>
              <label className="block text-sm font-medium text-navy">
                Message
                <textarea
                  name="message"
                  rows={4}
                  className="mt-2 w-full resize-y border border-line bg-paper px-4 py-3 outline-none transition focus:border-green"
                  placeholder="Team size, location, and start date"
                />
              </label>
              <button
                type="submit"
                className="w-full rounded-full bg-navy px-6 py-3 text-sm font-semibold text-white transition hover:bg-navy-soft"
              >
                Send enquiry
              </button>
            </form>
          </div>
        </section>
      </main>

      <footer className="border-t border-line">
        <div className="mx-auto flex max-w-6xl flex-col gap-4 px-5 py-8 text-sm text-muted sm:flex-row sm:items-center sm:justify-between sm:px-8">
          <p className="font-[family-name:var(--font-display)] text-base font-bold text-navy">
            Even Better Services
          </p>
          <p>© 2026 Even Better Services. All rights reserved.</p>
          <a href="https://evenbettertraining.co.uk" className="hover:text-navy">
            Positive Futures Training
          </a>
        </div>
      </footer>
    </div>
  );
}

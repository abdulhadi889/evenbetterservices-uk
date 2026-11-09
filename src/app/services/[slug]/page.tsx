import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { PageHero } from "@/components/PageHero";
import { Reveal } from "@/components/Reveal";
import { getService, serviceSlugs, services } from "@/content/services";
import { site } from "@/content/site";

export function generateStaticParams() {
  return serviceSlugs().map((slug) => ({ slug }));
}

export async function generateMetadata({
  params,
}: PageProps<"/services/[slug]">): Promise<Metadata> {
  const { slug } = await params;
  const service = getService(slug);
  if (!service) return { title: "Service" };
  return {
    title: service.name,
    description: service.short,
    alternates: { canonical: `${site.url}/services/${service.slug}` },
  };
}

export default async function ServiceDetailPage({
  params,
}: PageProps<"/services/[slug]">) {
  const { slug } = await params;
  const service = getService(slug);
  if (!service) notFound();

  const related = services.filter((s) => s.slug !== service.slug).slice(0, 3);

  return (
    <div className="atmosphere">
      <PageHero eyebrow="Our Services" title={service.name} description={service.short}>
        <Link
          href={`/contact?service=${encodeURIComponent(service.name)}`}
          className="mt-8 inline-flex rounded-full bg-green px-6 py-3 text-sm font-semibold text-white transition hover:bg-green-bright"
        >
          Request this service
        </Link>
      </PageHero>

      <section className="mx-auto max-w-6xl px-5 py-16 sm:px-8 sm:py-24">
        <div className="grid gap-12 lg:grid-cols-[1.2fr_0.8fr]">
          <Reveal>
            <div className="space-y-5 text-base leading-relaxed text-muted sm:text-lg">
              <p>{service.summary}</p>
              <p>
                Engagements typically include discovery, architecture, implementation,
                evaluation, and a structured handover so your team can operate and extend
                the system.
              </p>
            </div>
          </Reveal>
          <Reveal delay={0.08}>
            <div className="border border-line bg-white/70 p-6 sm:p-8">
              <p className="text-xs font-semibold uppercase tracking-[0.16em] text-muted">
                Typical outcomes
              </p>
              <ul className="mt-4 space-y-3 text-sm text-navy">
                {service.outcomes.map((item) => (
                  <li key={item} className="border-b border-line pb-3">
                    {item}
                  </li>
                ))}
              </ul>
              <p className="mt-6 text-sm text-muted">
                <span className="font-semibold text-navy">Ideal for:</span> {service.idealFor}
              </p>
            </div>
          </Reveal>
        </div>

        <div className="mt-20">
          <h2 className="font-[family-name:var(--font-display)] text-2xl font-bold text-navy">
            Related services
          </h2>
          <div className="mt-6 grid gap-6 md:grid-cols-3">
            {related.map((item) => (
              <Link
                key={item.slug}
                href={`/services/${item.slug}`}
                className="border-t border-line pt-4 transition hover:border-green"
              >
                <h3 className="font-[family-name:var(--font-display)] text-lg font-bold text-navy">
                  {item.name}
                </h3>
                <p className="mt-2 text-sm text-muted">{item.short}</p>
              </Link>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
}

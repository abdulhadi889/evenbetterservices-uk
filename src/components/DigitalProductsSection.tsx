import Image from "next/image";
import Link from "next/link";
import type { CSSProperties } from "react";
import { FadeIn } from "@/components/FadeIn";
import { studioDigitalProducts } from "@/content/studio";

type Props = {
  /** When true, omit the section heading (page already has a hero). */
  hideIntro?: boolean;
  /** Local page for full details; cards link here by default. */
  detailsBase?: string;
};

export function DigitalProductsSection({ hideIntro = false, detailsBase = "/digital-products" }: Props) {
  return (
    <section id="digital-products" className={`section-glow ${hideIntro ? "py-12 sm:py-16" : "section"}`}>
      <div className="shell">
        {!hideIntro ? (
          <FadeIn className="mb-10 flex flex-col gap-5 lg:flex-row lg:items-end lg:justify-between">
            <div className="max-w-2xl">
              <p className="eyebrow is-violet">Digital products</p>
              <h2 className="display mt-4 text-4xl sm:text-5xl">
                AI, software and products from the <span className="text-gradient-violet">Even Better studio.</span>
              </h2>
              <p className="lead mt-4">
                Eleven digital offers — from voice and chat agents to SaaS, mobile apps and connected systems.
              </p>
            </div>
            <Link href={detailsBase} className="btn btn-outline shrink-0">
              All digital products <span className="arrow">→</span>
            </Link>
          </FadeIn>
        ) : null}

        <div className="dp-grid">
          {studioDigitalProducts.map((item) => (
            <Link
              key={item.id}
              href={`${detailsBase}#${item.id}`}
              className="dp-card"
              style={{ "--accent": item.accent } as CSSProperties}
            >
              <div className="dp-card-visual" aria-hidden>
                <Image
                  className="dp-card-photo"
                  src={item.image}
                  alt=""
                  fill
                  sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 33vw"
                />
                <div className="dp-card-visual-veil" />
              </div>
              <div className="flex flex-1 flex-col p-5 sm:p-6">
                <span className="chip self-start">{item.kind}</span>
                <h3 className="mt-4 text-xl font-extrabold tracking-[-0.02em] text-white">{item.name}</h3>
                <p className="mt-2 flex-1 text-sm leading-relaxed text-muted">{item.blurb}</p>
                <span className="mt-5 inline-flex items-center gap-1.5 text-sm font-bold" style={{ color: item.accent }}>
                  View details <span aria-hidden>→</span>
                </span>
              </div>
            </Link>
          ))}
        </div>
      </div>
    </section>
  );
}

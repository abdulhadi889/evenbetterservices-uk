"use client";

import Link from "next/link";
import { useEffect, useRef } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import type { Service } from "@/content/services";
import { isExternalService } from "@/content/services";
import { ServiceLogo } from "@/components/ServiceIcon";
import { ServiceNavLink } from "@/components/ServiceNavLink";

gsap.registerPlugin(ScrollTrigger);

/** /services — dense premium grid with scroll depth. Distinct from Home cinema rail. */
export function SkillsShowcase({ services }: { services: Service[] }) {
  const root = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const el = root.current;
    if (!el) return;
    const cards = el.querySelectorAll<HTMLElement>("[data-show-card]");
    gsap.set(cards, { autoAlpha: 1, y: 0 });

    const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (reduce) return;

    const ctx = gsap.context(() => {
      cards.forEach((card, i) => {
        gsap.fromTo(
          card,
          { y: 48, autoAlpha: 0.35, scale: 0.97 },
          {
            y: 0,
            autoAlpha: 1,
            scale: 1,
            duration: 0.7,
            delay: (i % 3) * 0.05,
            ease: "power3.out",
            scrollTrigger: {
              trigger: card,
              start: "top 92%",
              once: true,
            },
            onComplete: () => {
              gsap.set(card, { clearProps: "transform,opacity,visibility" });
            },
          },
        );
      });
    }, el);

    const safety = window.setTimeout(() => {
      cards.forEach((card) => {
        if (getComputedStyle(card).opacity === "0") {
          gsap.set(card, { autoAlpha: 1, clearProps: "transform" });
        }
      });
    }, 2500);

    return () => {
      window.clearTimeout(safety);
      ctx.revert();
    };
  }, [services]);

  return (
    <div ref={root} className="grid gap-3 sm:grid-cols-2 lg:grid-cols-3">
      {services.map((service, index) => {
        const featured = index === 0 || index === 4 || index === 7;
        return (
          <article
            key={service.slug}
            data-show-card
            className={`group relative overflow-hidden rounded-3xl layer-card ${
              featured ? "sm:col-span-2 lg:col-span-2" : ""
            }`}
          >
            <div
              aria-hidden
              className="absolute inset-0 opacity-70 transition duration-500 group-hover:opacity-100"
              style={{
                background: `radial-gradient(90% 70% at ${featured ? "85%" : "100%"} 0%, ${service.accent}40, transparent 55%)`,
              }}
            />
            <div
              className={`relative flex h-full flex-col ${featured ? "p-7 sm:p-9" : "p-6 sm:p-7"}`}
            >
              <div className="flex items-start justify-between gap-4">
                <ServiceLogo
                  slug={service.slug}
                  accent={service.accent}
                  size={featured ? "lg" : "md"}
                />
                <span className="font-[family-name:var(--font-mono)] text-xs tracking-[0.14em] text-metal">
                  {String(index + 1).padStart(2, "0")}
                </span>
              </div>

              <h3
                className={`mt-6 font-[family-name:var(--font-display)] font-bold tracking-tight text-ink-text ${
                  featured ? "text-3xl sm:text-4xl" : "text-xl sm:text-2xl"
                }`}
              >
                <ServiceNavLink
                  service={service}
                  className="transition hover:text-green-bright"
                  aria-label={
                    isExternalService(service)
                      ? `${service.name} — opens evenbettertraining.co.uk in a new tab`
                      : service.name
                  }
                >
                  {service.name}
                </ServiceNavLink>
              </h3>
              <p className="mt-3 text-sm leading-relaxed text-muted sm:text-[0.95rem]">
                {featured ? service.summary.slice(0, 140) + "…" : service.short}
              </p>

              <ul className="mt-5 space-y-2">
                {service.outcomes.slice(0, featured ? 3 : 2).map((item) => (
                  <li
                    key={item}
                    className="border-l-2 pl-3 text-xs leading-relaxed text-metal-soft/80 sm:text-sm"
                    style={{ borderColor: `${service.accent}99` }}
                  >
                    {item}
                  </li>
                ))}
              </ul>

              <div className="mt-7 flex flex-wrap gap-4">
                <ServiceNavLink
                  service={service}
                  className="text-sm font-semibold text-ink-text transition group-hover:text-green-bright"
                >
                  {isExternalService(service) ? "Visit training site ↗" : "Details →"}
                </ServiceNavLink>
                {isExternalService(service) ? (
                  <a
                    href={service.externalHref}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="text-sm font-semibold text-green-bright"
                  >
                    evenbettertraining.co.uk
                  </a>
                ) : (
                  <Link
                    href={`/contact?service=${encodeURIComponent(service.name)}`}
                    className="text-sm font-semibold text-green-bright"
                  >
                    Enquire
                  </Link>
                )}
              </div>
            </div>
          </article>
        );
      })}
    </div>
  );
}

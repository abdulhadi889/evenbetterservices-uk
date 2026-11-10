"use client";

import { useEffect, useRef } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import type { Service } from "@/content/services";
import { isExternalService } from "@/content/services";
import { ServiceLogo } from "@/components/ServiceIcon";
import { ServiceNavLink } from "@/components/ServiceNavLink";

gsap.registerPlugin(ScrollTrigger);

/** Home skills — GSAP scroll cinema rail. Distinct from /services showcase. */
export function SkillsCinema({ services }: { services: Service[] }) {
  const root = useRef<HTMLDivElement>(null);
  const track = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const el = root.current;
    const rail = track.current;
    if (!el || !rail) return;

    const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    const cards = rail.querySelectorAll<HTMLElement>("[data-skill-card]");

    gsap.set(cards, { autoAlpha: 1, y: 0 });

    if (reduce || window.innerWidth < 900) {
      return;
    }

    const ctx = gsap.context(() => {
      const total = Math.max(rail.scrollWidth - window.innerWidth + 80, 0);
      gsap.to(rail, {
        x: () => -total,
        ease: "none",
        scrollTrigger: {
          trigger: el,
          start: "top top",
          end: () => `+=${total + window.innerHeight * 0.35}`,
          pin: true,
          scrub: 0.85,
          anticipatePin: 1,
          invalidateOnRefresh: true,
        },
      });

      cards.forEach((card, i) => {
        gsap.fromTo(
          card,
          { y: 40, rotateZ: i % 2 === 0 ? -1.5 : 1.5 },
          {
            y: 0,
            rotateZ: 0,
            ease: "none",
            scrollTrigger: {
              trigger: card,
              containerAnimation: undefined,
              start: "left 90%",
              end: "left 40%",
              scrub: true,
            },
          },
        );
      });
    }, el);

    const safety = window.setTimeout(() => {
      cards.forEach((card) => {
        if (getComputedStyle(card).opacity === "0") {
          gsap.set(card, { autoAlpha: 1, y: 0, clearProps: "transform" });
        }
      });
    }, 2500);

    return () => {
      window.clearTimeout(safety);
      ctx.revert();
    };
  }, [services]);

  return (
    <section ref={root} className="relative overflow-hidden bg-ink">
      <div className="pointer-events-none absolute inset-0 mesh-glow opacity-70" aria-hidden />
      <div className="relative px-5 pt-14 sm:px-8 sm:pt-16">
        <p className="font-[family-name:var(--font-mono)] text-[11px] font-medium uppercase tracking-[0.24em] text-green-bright">
          Nine services
        </p>
        <h2 className="mt-2 max-w-xl font-[family-name:var(--font-display)] text-4xl font-extrabold tracking-tight text-ink-text sm:text-5xl">
          How we can help.
        </h2>
        <p className="mt-3 max-w-xl text-sm text-muted sm:text-base">
          Click any service to find out more.
        </p>
      </div>

      <div className="relative mt-8 pb-16 sm:pb-20">
        <div
          ref={track}
          className="flex w-max gap-4 px-5 sm:gap-5 sm:px-8 md:will-change-transform"
        >
          {services.map((service, index) => (
            <ServiceNavLink
              key={service.slug}
              service={service}
              data-skill-card
              className="group relative block h-[22rem] w-[min(78vw,20rem)] shrink-0 overflow-hidden rounded-3xl layer-card sm:h-[24rem] sm:w-[22rem]"
              aria-label={
                isExternalService(service)
                  ? `${service.name} — opens evenbettertraining.co.uk in a new tab`
                  : service.name
              }
            >
              <div
                aria-hidden
                className="absolute inset-0 opacity-80 transition duration-500 group-hover:opacity-100"
                style={{
                  background: `radial-gradient(120% 80% at 100% 0%, ${service.accent}55, transparent 55%), linear-gradient(180deg, #0c1522 0%, #03070c 100%)`,
                }}
              />
              <div className="relative flex h-full flex-col justify-between p-6 sm:p-7">
                <div className="flex items-start justify-between">
                  <ServiceLogo slug={service.slug} accent={service.accent} size="lg" />
                  <span className="font-[family-name:var(--font-mono)] text-xs tracking-[0.16em] text-metal">
                    {String(index + 1).padStart(2, "0")}
                  </span>
                </div>
                <div>
                  <h3 className="font-[family-name:var(--font-display)] text-2xl font-bold tracking-tight text-ink-text transition group-hover:text-green-bright sm:text-3xl">
                    {service.name}
                  </h3>
                  <p className="mt-3 text-sm leading-relaxed text-muted">{service.short}</p>
                  <p className="mt-5 text-sm font-semibold text-green-bright">
                    {isExternalService(service) ? "Visit training site ↗" : "Explore →"}
                  </p>
                </div>
              </div>
            </ServiceNavLink>
          ))}
          <div className="w-8 shrink-0 sm:w-16" aria-hidden />
        </div>
      </div>
    </section>
  );
}

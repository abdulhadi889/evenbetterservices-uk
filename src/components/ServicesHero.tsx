"use client";

import { useState } from "react";
import { coreServices, getServiceHref, isExternalService } from "@/content/services";

export function ServicesHero() {
  const [active, setActive] = useState(0);
  const service = coreServices[active] ?? coreServices[0];

  return (
    <section className="services-hero relative overflow-hidden border-b border-white/10">
      <div className="services-hero-glow" aria-hidden />
      <div className="services-hero-mesh" aria-hidden />
      <div className="relative mx-auto grid max-w-6xl gap-10 px-5 py-16 sm:px-8 lg:grid-cols-[1.05fr_0.95fr] lg:items-end lg:py-20">
        <div className="services-hero-copy-in">
          <p className="text-sm font-medium text-[#ff7a18]">Services</p>
          <h1 className="display mt-4 max-w-xl text-4xl text-white sm:text-5xl lg:text-6xl">
            Practical help for people and businesses.
          </h1>
          <p className="mt-4 max-w-lg text-base leading-relaxed text-[#c3ccc8] sm:text-lg">
            Training, care, growth, travel, staffing and utilities — the everyday services under Even Better.
            Digital products live on their own page.
          </p>
          <div className="mt-8 flex flex-wrap gap-3">
            <a href="#services" className="btn-brand rounded-full px-5 py-2.5 text-sm font-semibold">
              Browse services
            </a>
            <a href="/contact" className="btn-light rounded-full px-5 py-2.5 text-sm font-semibold">
              Get in touch
            </a>
          </div>
        </div>

        <div className="services-hero-panel services-hero-panel-in">
          <p className="text-[11px] font-semibold uppercase tracking-[0.16em] text-white/40">
            Pick a service
          </p>
          <div className="mt-4 flex flex-wrap gap-2">
            {coreServices.map((item, index) => (
              <button
                key={item.slug}
                type="button"
                onClick={() => setActive(index)}
                className={`rounded-full px-3 py-1.5 text-[11px] font-semibold uppercase tracking-[0.1em] transition duration-200 ${
                  active === index
                    ? "bg-white text-[#0c0c0e]"
                    : "border border-white/15 bg-white/5 text-white/70 hover:text-white"
                }`}
              >
                {item.name.replace(/^Even Better\s+/i, "")}
              </button>
            ))}
          </div>
          <div key={service.slug} className="services-hero-copy mt-6">
            <p className="text-xs font-semibold uppercase tracking-[0.16em]" style={{ color: service.accent }}>
              Service
            </p>
            <h2 className="display mt-3 text-2xl text-white sm:text-3xl">{service.name}</h2>
            <p className="mt-3 text-sm leading-relaxed text-[#c3ccc8] sm:text-base">{service.short}</p>
            <a
              href={isExternalService(service) ? getServiceHref(service) : `#${service.slug}`}
              {...(isExternalService(service)
                ? { target: "_blank", rel: "noopener noreferrer" }
                : {})}
              className="mt-6 inline-flex text-sm font-semibold transition hover:opacity-80"
              style={{ color: service.accent }}
            >
              {isExternalService(service) ? "Open service ↗" : "View below →"}
            </a>
          </div>
        </div>
      </div>
    </section>
  );
}

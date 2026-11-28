"use client";

import { useEffect, useRef, useState, type CSSProperties } from "react";
import { ServiceLogo } from "@/components/ServiceIcon";
import { ServiceNavLink } from "@/components/ServiceNavLink";
import { ServiceVisual } from "@/components/ServiceVisual";
import { isExternalService, type Service } from "@/content/services";

function ServiceCard({ service, index }: { service: Service; index: number }) {
  const [open, setOpen] = useState(false);
  const [visible, setVisible] = useState(false);
  const ref = useRef<HTMLElement>(null);
  const features = service.outcomes.slice(0, 3);
  const accentStyle = {
    "--accent": service.accent,
    "--delay": `${Math.min(index, 5) * 40}ms`,
  } as CSSProperties;

  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (reduce) {
      setVisible(true);
      return;
    }
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setVisible(true);
          observer.disconnect();
        }
      },
      { threshold: 0.12, rootMargin: "0px 0px -5% 0px" },
    );
    observer.observe(el);
    return () => observer.disconnect();
  }, []);

  return (
    <article
      id={service.slug}
      ref={ref}
      data-open={open}
      className={`service-card group flex flex-col scroll-mt-28 ${visible ? "is-visible" : ""}`}
      style={accentStyle}
    >
      <ServiceVisual slug={service.slug} accent={service.accent} />
      <button
        type="button"
        aria-expanded={open}
        onClick={() => setOpen((value) => !value)}
        className="flex flex-1 cursor-pointer flex-col border-0 bg-transparent p-5 text-left sm:p-6"
      >
        <span className="flex items-start justify-between gap-3">
          <ServiceLogo slug={service.slug} accent={service.accent} />
          <span className="flex flex-wrap items-center justify-end gap-1.5">
            {service.statusLabel ? (
              <span className="rounded-full border border-white/20 bg-white/10 px-2.5 py-1 text-[10px] font-semibold uppercase tracking-[0.14em] text-white/85">
                {service.statusLabel}
              </span>
            ) : null}
            <span
              className="rounded-full px-2.5 py-1 text-[10px] font-semibold uppercase tracking-[0.14em]"
              style={{
                color: service.accent,
                background: `${service.accent}18`,
                border: `1px solid ${service.accent}40`,
              }}
            >
              {service.category === "software" ? "Software" : "Service"}
            </span>
          </span>
        </span>

        <h3 className="display mt-4 text-[1.45rem] leading-tight text-white sm:text-[1.55rem]">{service.name}</h3>
        <p className="mt-2 text-sm leading-relaxed text-[#c3ccc8]">{service.short}</p>
        {service.notice ? (
          <p className="mt-3 rounded-lg border border-[#ffb070]/35 bg-[#ff7a18]/12 px-3 py-2 text-xs leading-relaxed text-[#ffd7a8]">
            {service.notice}
          </p>
        ) : null}

        <ul className="mt-4 flex flex-wrap gap-2">
          {features.map((feature) => (
            <li
              key={feature}
              className="rounded-md border border-white/10 bg-white/[0.03] px-2.5 py-1 text-[11px] leading-snug text-white/70"
            >
              {feature}
            </li>
          ))}
        </ul>

        <div className={`service-expand ${open ? "is-open" : ""}`}>
          <div>
            <p className="pt-4 text-sm leading-relaxed text-[#d5dbd8]">{service.summary}</p>
            <p className="mt-3 text-xs text-white/45">
              Ideal for: <span className="text-white/70">{service.idealFor}</span>
            </p>
          </div>
        </div>

        <span
          className="mt-5 inline-flex items-center gap-2 text-sm font-semibold"
          style={{ color: service.accent }}
        >
          {open ? "Show less" : "Read more"}
          <span aria-hidden className={`transition-transform duration-200 ${open ? "rotate-45" : ""}`}>
            +
          </span>
        </span>
      </button>

      <div className={`service-expand px-5 sm:px-6 ${open ? "is-open" : ""}`}>
        <div className="pb-5 sm:pb-6">
          <ServiceNavLink
            service={service}
            className="inline-flex rounded-full px-4 py-2 text-sm font-semibold text-[#0c0c0e] transition hover:brightness-110"
            style={{ background: service.accent }}
          >
            {isExternalService(service)
              ? service.externalLabel ?? "Open external site"
              : "Open service page"}
          </ServiceNavLink>
        </div>
      </div>
    </article>
  );
}

export function ServiceGrid({ services }: { services: Service[] }) {
  return (
    <div className="grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-3">
      {services.map((service, index) => (
        <ServiceCard key={service.slug} service={service} index={index} />
      ))}
    </div>
  );
}

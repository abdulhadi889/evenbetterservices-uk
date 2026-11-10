"use client";

import { useId, useState } from "react";
import { services, type Service } from "@/content/services";

function ServiceCard({ service }: { service: Service }) {
  const [open, setOpen] = useState(false);
  const panelId = useId();

  return (
    <article
      className="service-card flex h-full flex-col p-5 sm:p-6"
      data-open={open}
    >
      <button
        type="button"
        className="flex w-full flex-1 flex-col text-left"
        aria-expanded={open}
        aria-controls={panelId}
        onClick={() => setOpen((v) => !v)}
      >
        <span className="text-2xl" aria-hidden>
          {service.emoji}
        </span>
        <h3 className="mt-3 text-lg font-bold text-navy">{service.name}</h3>
        <p className="mt-2 text-sm text-muted">
          {open ? "Hide details" : "Click to find out more"}
        </p>
      </button>
      <div
        id={panelId}
        role="region"
        aria-label={`${service.name} details`}
        className={`overflow-hidden transition-[max-height,opacity,margin] duration-300 ${
          open ? "mt-4 max-h-96 opacity-100" : "max-h-0 opacity-0"
        }`}
      >
        <p className="text-sm leading-relaxed text-[var(--text)]">{service.description}</p>
      </div>
    </article>
  );
}

type Props = {
  limit?: number;
};

export function ServiceGrid({ limit }: Props) {
  const items = typeof limit === "number" ? services.slice(0, limit) : services;

  return (
    <div className="grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-3 lg:gap-6">
      {items.map((service) => (
        <ServiceCard key={service.slug} service={service} />
      ))}
    </div>
  );
}

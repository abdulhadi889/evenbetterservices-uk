"use client";

import { useState } from "react";
import { ServiceLogo } from "@/components/ServiceIcon";
import { ServiceNavLink } from "@/components/ServiceNavLink";
import { isExternalService, type Service } from "@/content/services";

export function ServiceGrid({ services }: { services: Service[] }) {
  const [open, setOpen] = useState<string | null>(null);

  return (
    <div className="grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-3">
      {services.map((service, index) => {
        const expanded = open === service.slug;
        return (
          <article
            key={service.slug}
            data-open={expanded}
            className="service-card flex flex-col p-6"
          >
            <button
              type="button"
              aria-expanded={expanded}
              onClick={() => setOpen(expanded ? null : service.slug)}
              className="flex flex-1 cursor-pointer flex-col border-0 bg-transparent p-0 text-left"
            >
              <span className="flex items-start justify-between gap-3">
                <ServiceLogo slug={service.slug} accent="#20B2AA" />
                <span className="text-xs font-semibold tracking-[0.14em] text-[#20B2AA]">
                  {String(index + 1).padStart(2, "0")}
                </span>
              </span>
              <h3 className="mt-5 text-xl font-bold tracking-tight text-[#0A2540]">
                {service.name}
              </h3>
              <p className="mt-2 text-sm leading-relaxed text-[#333333]">{service.short}</p>
              {expanded ? (
                <p className="mt-4 text-sm leading-relaxed text-[#333333]">{service.summary}</p>
              ) : (
                <span className="mt-4 text-sm font-semibold text-[#20B2AA]">
                  Click to read more
                </span>
              )}
            </button>
            {expanded ? (
              <ServiceNavLink
                service={service}
                className="mt-4 inline-flex text-sm font-semibold text-[#0A2540] hover:text-[#20B2AA]"
              >
                {isExternalService(service) ? "Visit Even Better Training" : "Open service page"}
              </ServiceNavLink>
            ) : null}
          </article>
        );
      })}
    </div>
  );
}

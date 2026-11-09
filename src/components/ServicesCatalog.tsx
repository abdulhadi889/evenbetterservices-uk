"use client";

import Link from "next/link";
import { AnimatePresence, motion } from "framer-motion";
import { useState } from "react";
import type { Service } from "@/content/services";
import { ServiceLogo } from "@/components/ServiceIcon";

/** Professional catalogue for /services — expand detail. Distinct from Home bento. */
export function ServicesCatalog({ services }: { services: Service[] }) {
  const [open, setOpen] = useState<string | null>(services[0]?.slug ?? null);

  return (
    <div className="overflow-hidden rounded-2xl border border-white/[0.07] bg-ink-elevated">
      {services.map((service, index) => {
        const isOpen = open === service.slug;
        return (
          <motion.article
            key={service.slug}
            initial={{ opacity: 1, y: 10 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.12 }}
            transition={{ duration: 0.4, delay: (index % 5) * 0.035 }}
            className={`group relative border-b border-white/[0.06] last:border-0 ${
              isOpen ? "bg-panel/60" : "hover:bg-panel/35"
            }`}
            onMouseEnter={() => setOpen(service.slug)}
            onMouseLeave={() =>
              setOpen((cur) => (cur === service.slug ? null : cur))
            }
          >
            <div
              aria-hidden
              className={`pointer-events-none absolute inset-y-0 left-0 w-[2px] transition-opacity duration-300 ${
                isOpen ? "opacity-100" : "opacity-0 group-hover:opacity-70"
              }`}
              style={{ background: service.accent }}
            />
            <button
              type="button"
              aria-expanded={isOpen}
              onClick={() =>
                setOpen((cur) => (cur === service.slug ? null : service.slug))
              }
              className="flex w-full items-center gap-3.5 px-4 py-5 text-left sm:gap-5 sm:px-6 sm:py-5"
            >
              <span className="service-index w-8 shrink-0 font-[family-name:var(--font-mono)] text-xs font-medium tracking-[0.12em] text-metal/70 sm:w-10 sm:text-sm">
                {String(index + 1).padStart(2, "0")}
              </span>
              <ServiceLogo slug={service.slug} accent={service.accent} />
              <span className="min-w-0 flex-1">
                <span className="block font-[family-name:var(--font-display)] text-base font-bold tracking-tight text-ink-text sm:text-lg">
                  {service.name}
                </span>
                <span className="mt-0.5 block truncate text-sm text-muted">
                  {service.short}
                </span>
              </span>
              <span
                className={`shrink-0 text-lg leading-none text-metal transition ${
                  isOpen ? "rotate-45 text-green-bright" : ""
                }`}
                aria-hidden
              >
                +
              </span>
            </button>

            <AnimatePresence initial={false}>
              {isOpen ? (
                <motion.div
                  key="panel"
                  initial={{ height: 0, opacity: 0 }}
                  animate={{ height: "auto", opacity: 1 }}
                  exit={{ height: 0, opacity: 0 }}
                  transition={{ duration: 0.3, ease: [0.22, 1, 0.36, 1] }}
                  className="overflow-hidden"
                >
                  <div className="grid gap-5 px-4 pb-5 sm:grid-cols-[1fr_auto] sm:gap-8 sm:px-6 sm:pb-6 sm:pl-[6.75rem]">
                    <ul className="space-y-2">
                      {service.outcomes.map((item) => (
                        <li
                          key={item}
                          className="border-l pl-3 text-sm text-muted"
                          style={{ borderColor: `${service.accent}66` }}
                        >
                          {item}
                        </li>
                      ))}
                    </ul>
                    <div className="flex flex-wrap items-start gap-2.5 sm:flex-col sm:items-end">
                      <Link
                        href={`/services/${service.slug}`}
                        className="rounded-full border border-white/10 bg-white/[0.03] px-4 py-2 text-sm font-semibold text-ink-text transition hover:border-metal/30 hover:text-metal-soft"
                      >
                        Details
                      </Link>
                      <Link
                        href={`/contact?service=${encodeURIComponent(service.name)}`}
                        className="rounded-full bg-green px-4 py-2 text-sm font-semibold text-white transition hover:bg-green-bright"
                      >
                        Enquire
                      </Link>
                    </div>
                  </div>
                </motion.div>
              ) : null}
            </AnimatePresence>
          </motion.article>
        );
      })}
    </div>
  );
}

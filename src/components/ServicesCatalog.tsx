"use client";

import Link from "next/link";
import { AnimatePresence, motion } from "framer-motion";
import { useState } from "react";
import type { Service } from "@/content/services";
import { ServiceIcon } from "@/components/ServiceIcon";

/** Professional catalog for /services — expand / hover detail. Distinct from Home bento. */
export function ServicesCatalog({ services }: { services: Service[] }) {
  const [open, setOpen] = useState<string | null>(services[0]?.slug ?? null);

  return (
    <div className="mt-4 divide-y divide-white/10 overflow-hidden rounded-2xl border border-white/10 bg-ink-elevated">
      {services.map((service, index) => {
        const isOpen = open === service.slug;
        return (
          <motion.article
            key={service.slug}
            initial={{ opacity: 1, y: 12 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.15 }}
            transition={{ duration: 0.4, delay: (index % 5) * 0.04 }}
            className="group relative"
            onMouseEnter={() => setOpen(service.slug)}
            onMouseLeave={() => setOpen((cur) => (cur === service.slug ? null : cur))}
          >
            <div
              aria-hidden
              className="pointer-events-none absolute inset-y-0 left-0 w-0.5 origin-top scale-y-0 transition-transform duration-300 group-hover:scale-y-100"
              style={{ background: service.accent }}
            />
            <button
              type="button"
              aria-expanded={isOpen}
              onClick={() =>
                setOpen((cur) => (cur === service.slug ? null : service.slug))
              }
              className="flex w-full items-center gap-4 px-4 py-5 text-left sm:gap-6 sm:px-6 sm:py-6"
            >
              <span
                className="service-index w-10 shrink-0 font-[family-name:var(--font-mono)] text-sm font-semibold tracking-[0.12em]"
                style={{ color: service.accent }}
              >
                {String(index + 1).padStart(2, "0")}
              </span>
              <span
                className="hidden h-10 w-10 shrink-0 items-center justify-center rounded-xl border border-white/10 bg-panel sm:inline-flex"
                style={{ color: service.accent }}
              >
                <ServiceIcon slug={service.slug} />
              </span>
              <span className="min-w-0 flex-1">
                <span className="block font-[family-name:var(--font-display)] text-lg font-bold tracking-tight text-white sm:text-xl">
                  {service.name}
                </span>
                <span className="mt-1 block truncate text-sm text-muted">
                  {service.short}
                </span>
              </span>
              <span
                className={`shrink-0 text-xl leading-none text-green-bright transition ${
                  isOpen ? "rotate-45" : ""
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
                  <div className="grid gap-5 px-4 pb-6 sm:grid-cols-[1fr_auto] sm:px-6 sm:pl-[5.5rem]">
                    <ul className="space-y-2">
                      {service.outcomes.map((item) => (
                        <li
                          key={item}
                          className="border-l-2 pl-3 text-sm text-white/70"
                          style={{ borderColor: `${service.accent}88` }}
                        >
                          {item}
                        </li>
                      ))}
                    </ul>
                    <div className="flex flex-wrap items-start gap-3 sm:flex-col sm:items-end">
                      <Link
                        href={`/services/${service.slug}`}
                        className="rounded-full border border-white/15 bg-white/5 px-4 py-2 text-sm font-semibold text-white transition hover:border-green/40 hover:text-green-bright"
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

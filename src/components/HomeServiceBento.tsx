"use client";

import Link from "next/link";
import { motion } from "framer-motion";
import type { Service } from "@/content/services";
import { ServiceIcon } from "@/components/ServiceIcon";

/** Compact mosaic for Home — icon + title + one line. Not used on /services. */
export function HomeServiceBento({ services }: { services: Service[] }) {
  return (
    <div className="mt-12 grid grid-cols-2 gap-3 md:grid-cols-4 md:grid-rows-3 md:gap-3">
      {services.map((service, index) => {
        const featured = index === 0 || index === 5;
        return (
          <motion.div
            key={service.slug}
            initial={{ opacity: 1, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{
              duration: 0.45,
              delay: (index % 5) * 0.05,
              ease: [0.22, 1, 0.36, 1],
            }}
            whileHover={{ y: -4, transition: { duration: 0.2 } }}
            className={
              featured
                ? "col-span-2 row-span-1 md:col-span-2"
                : "col-span-1"
            }
          >
            <Link
              href={`/services/${service.slug}`}
              className="group relative flex h-full min-h-[7.5rem] flex-col justify-between overflow-hidden rounded-2xl border border-white/10 bg-panel p-4 transition hover:border-green/45 sm:min-h-[8.5rem] sm:p-5"
            >
              <div
                aria-hidden
                className="pointer-events-none absolute inset-0 opacity-0 transition duration-300 group-hover:opacity-100"
                style={{
                  background: `radial-gradient(280px circle at 90% 10%, ${service.accent}28, transparent 50%)`,
                }}
              />
              <div className="relative flex items-start justify-between gap-3">
                <span
                  className="inline-flex h-9 w-9 items-center justify-center rounded-xl border border-white/10 bg-ink-elevated"
                  style={{ color: service.accent }}
                >
                  <ServiceIcon slug={service.slug} color="currentColor" />
                </span>
                <span
                  className="font-[family-name:var(--font-mono)] text-[10px] font-semibold tracking-[0.16em] text-white/35"
                  aria-hidden
                >
                  {String(index + 1).padStart(2, "0")}
                </span>
              </div>
              <div className="relative mt-4">
                <h3
                  className={`font-[family-name:var(--font-display)] font-bold tracking-tight text-white transition group-hover:text-green-bright ${
                    featured ? "text-lg sm:text-xl" : "text-base sm:text-lg"
                  }`}
                >
                  {service.name}
                </h3>
                <p className="mt-1 line-clamp-1 text-xs text-muted sm:text-sm">
                  {service.short}
                </p>
              </div>
            </Link>
          </motion.div>
        );
      })}
    </div>
  );
}

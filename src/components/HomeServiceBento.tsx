"use client";

import Link from "next/link";
import { motion } from "framer-motion";
import type { Service } from "@/content/services";
import { ServiceLogo } from "@/components/ServiceIcon";

/** Home mosaic — logo + title + one line. Distinct from /services catalogue. */
export function HomeServiceBento({ services }: { services: Service[] }) {
  return (
    <div className="mt-12 grid grid-cols-2 gap-2.5 md:grid-cols-4 md:gap-3">
      {services.map((service, index) => {
        const featured = index === 0 || index === 5;
        return (
          <motion.div
            key={service.slug}
            initial={{ opacity: 1, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{
              duration: 0.5,
              delay: (index % 5) * 0.05,
              ease: [0.22, 1, 0.36, 1],
            }}
            whileHover={{ y: -4, transition: { duration: 0.22 } }}
            className={featured ? "col-span-2" : "col-span-1"}
          >
            <Link
              href={`/services/${service.slug}`}
              className="group relative flex h-full min-h-[7.5rem] flex-col justify-between overflow-hidden rounded-2xl border border-white/[0.06] bg-panel p-4 transition hover:border-green/35 hover:bg-panel-hover sm:min-h-[8.5rem] sm:p-5"
            >
              <div
                aria-hidden
                className="pointer-events-none absolute inset-0 opacity-0 transition duration-500 group-hover:opacity-100"
                style={{
                  background: `radial-gradient(280px circle at 100% 0%, ${service.accent}2a, transparent 55%)`,
                }}
              />
              <div className="relative flex items-start justify-between gap-3">
                <ServiceLogo
                  slug={service.slug}
                  accent={service.accent}
                  size={featured ? "lg" : "md"}
                />
                <span
                  className="font-[family-name:var(--font-mono)] text-[10px] font-medium tracking-[0.16em] text-muted/70"
                  aria-hidden
                >
                  {String(index + 1).padStart(2, "0")}
                </span>
              </div>
              <div className="relative mt-4">
                <h3
                  className={`font-[family-name:var(--font-display)] tracking-tight text-ink-text transition group-hover:text-green-bright ${
                    featured ? "text-2xl sm:text-[1.65rem]" : "text-lg sm:text-xl"
                  }`}
                >
                  {service.name}
                </h3>
                <p className="mt-1.5 line-clamp-1 text-xs font-light text-muted sm:text-sm">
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

"use client";

import Link from "next/link";
import { motion, useMotionTemplate, useMotionValue, useSpring } from "framer-motion";
import { useRef, type MouseEvent } from "react";
import type { Service } from "@/content/services";

type Props = {
  service: Service;
  index: number;
  featured?: boolean;
};

export function ServiceCard({ service, index, featured = false }: Props) {
  const ref = useRef<HTMLElement>(null);
  const mx = useMotionValue(50);
  const my = useMotionValue(50);
  const springX = useSpring(mx, { stiffness: 120, damping: 20 });
  const springY = useSpring(my, { stiffness: 120, damping: 20 });
  const glow = useMotionTemplate`radial-gradient(420px circle at ${springX}% ${springY}%, ${service.accent}33, transparent 45%)`;

  function onMove(e: MouseEvent<HTMLElement>) {
    const el = ref.current;
    if (!el) return;
    const rect = el.getBoundingClientRect();
    mx.set(((e.clientX - rect.left) / rect.width) * 100);
    my.set(((e.clientY - rect.top) / rect.height) * 100);
  }

  return (
    <motion.article
      ref={ref}
      onMouseMove={onMove}
      // Start visible so SSR / slow hydration never blanks the grid (fail-open).
      initial={{ opacity: 1, y: 28 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "-40px", amount: 0.15 }}
      transition={{ duration: 0.55, delay: (index % 6) * 0.06, ease: [0.22, 1, 0.36, 1] }}
      whileHover={{ y: -6, transition: { duration: 0.25 } }}
      className={`group relative overflow-hidden rounded-2xl border border-white/10 bg-panel ${
        featured ? "md:col-span-2 lg:col-span-2" : ""
      }`}
    >
      <motion.div
        aria-hidden
        className="pointer-events-none absolute inset-0 opacity-0 transition-opacity duration-300 group-hover:opacity-100"
        style={{ background: glow }}
      />
      <div
        aria-hidden
        className="pointer-events-none absolute -right-8 -top-8 h-32 w-32 rounded-full opacity-40 blur-2xl transition duration-500 group-hover:opacity-70"
        style={{ background: service.accent }}
      />
      <div
        aria-hidden
        className="absolute inset-x-0 top-0 h-px origin-left scale-x-0 bg-gradient-to-r from-transparent via-green-bright to-transparent transition-transform duration-500 group-hover:scale-x-100"
      />

      <div className={`relative flex h-full flex-col p-6 sm:p-7 ${featured ? "sm:p-9" : ""}`}>
        <div className="flex items-start justify-between gap-4">
          <span
            className="service-index font-[family-name:var(--font-mono)] text-sm font-semibold tracking-[0.14em]"
            style={{ color: service.accent }}
          >
            {String(index + 1).padStart(2, "0")}
          </span>
          <span
            className="mt-1 h-2 w-2 rounded-full shadow-[0_0_12px_currentColor]"
            style={{ background: service.accent, color: service.accent }}
            aria-hidden
          />
        </div>

        <h3
          className={`mt-5 font-[family-name:var(--font-display)] font-bold tracking-tight text-white ${
            featured ? "text-2xl sm:text-3xl" : "text-xl sm:text-2xl"
          }`}
        >
          <Link href={`/services/${service.slug}`} className="transition hover:text-green-bright">
            {service.name}
          </Link>
        </h3>

        <p className="mt-3 flex-1 text-sm leading-relaxed text-muted sm:text-base">
          {featured ? service.summary : service.short}
        </p>

        <ul className="mt-5 space-y-2">
          {service.outcomes.slice(0, featured ? 3 : 2).map((item) => (
            <li
              key={item}
              className="border-l-2 pl-3 text-xs leading-relaxed text-white/65 sm:text-sm"
              style={{ borderColor: `${service.accent}88` }}
            >
              {item}
            </li>
          ))}
        </ul>

        <div className="mt-6 flex flex-wrap items-center gap-4">
          <Link
            href={`/services/${service.slug}`}
            className="inline-flex items-center gap-2 text-sm font-semibold text-white transition group-hover:text-green-bright"
          >
            View details
            <span aria-hidden className="transition-transform group-hover:translate-x-1">
              →
            </span>
          </Link>
          <Link
            href={`/contact?service=${encodeURIComponent(service.name)}`}
            className="text-sm font-semibold text-green-bright/90 hover:text-green-bright"
          >
            Enquire
          </Link>
        </div>
      </div>
    </motion.article>
  );
}

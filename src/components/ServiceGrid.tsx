"use client";

import { useEffect, useId, useRef, useState } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { services, type Service } from "@/content/services";
import { prefersReducedMotion } from "@/lib/motion";

gsap.registerPlugin(ScrollTrigger);

function ServiceCard({ service }: { service: Service }) {
  const [open, setOpen] = useState(false);
  const panelId = useId();
  const panelRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const panel = panelRef.current;
    if (!panel) return;

    if (prefersReducedMotion()) {
      panel.style.maxHeight = open ? "28rem" : "0px";
      panel.style.opacity = open ? "1" : "0";
      panel.style.marginTop = open ? "1rem" : "0px";
      return;
    }

    if (open) {
      gsap.fromTo(
        panel,
        { maxHeight: 0, opacity: 0, marginTop: 0 },
        {
          maxHeight: 420,
          opacity: 1,
          marginTop: 16,
          duration: 0.45,
          ease: "power2.out",
        },
      );
    } else {
      gsap.to(panel, {
        maxHeight: 0,
        opacity: 0,
        marginTop: 0,
        duration: 0.3,
        ease: "power2.inOut",
      });
    }
  }, [open]);

  return (
    <article
      className="service-card service-card-motion flex h-full flex-col p-5 sm:p-6"
      data-open={open}
    >
      <button
        type="button"
        className="flex w-full flex-1 flex-col text-left"
        aria-expanded={open}
        aria-controls={panelId}
        onClick={() => setOpen((v) => !v)}
      >
        <span className="text-2xl transition-transform duration-300 group-hover:scale-110" aria-hidden>
          {service.emoji}
        </span>
        <h3 className="mt-3 text-lg font-bold tracking-tight text-navy">{service.name}</h3>
        <p className="mt-2 text-sm text-muted">
          {open ? "Hide details" : "Click to find out more"}
        </p>
      </button>
      <div
        ref={panelRef}
        id={panelId}
        role="region"
        aria-label={`${service.name} details`}
        className="overflow-hidden opacity-0"
        style={{ maxHeight: 0 }}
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
  const gridRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const grid = gridRef.current;
    if (!grid) return;
    const cards = grid.querySelectorAll(".service-card-motion");

    if (prefersReducedMotion()) {
      gsap.set(cards, { opacity: 1, y: 0 });
      return;
    }

    const ctx = gsap.context(() => {
      gsap.fromTo(
        cards,
        { opacity: 0, y: 36 },
        {
          opacity: 1,
          y: 0,
          duration: 0.7,
          stagger: 0.07,
          ease: "power3.out",
          scrollTrigger: {
            trigger: grid,
            start: "top 85%",
            once: true,
          },
        },
      );
    }, grid);

    return () => ctx.revert();
  }, [items.length]);

  return (
    <div
      ref={gridRef}
      className="grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-3 lg:gap-6"
    >
      {items.map((service) => (
        <ServiceCard key={service.slug} service={service} />
      ))}
    </div>
  );
}

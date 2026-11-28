"use client";

import { useState } from "react";
import type { Faq } from "@/content/faqs";

export function FaqAccordion({ items }: { items: Faq[] }) {
  const [open, setOpen] = useState<number | null>(0);

  return (
    <div className="divide-y divide-line">
      {items.map((faq, index) => {
        const isOpen = open === index;
        const panelId = `faq-panel-${index}`;
        const buttonId = `faq-button-${index}`;
        return (
          <div key={faq.question} className="border-t border-line first:border-0">
            <button
              type="button"
              aria-expanded={isOpen}
              onClick={() => setOpen(isOpen ? null : index)}
              className="flex w-full items-start justify-between gap-6 py-6 text-left"
            >
              <span className="flex gap-4">
                <span className="service-index pt-1 font-[family-name:var(--font-mono)] text-xs font-medium tracking-[0.16em] text-metal">
                  {String(index + 1).padStart(2, "0")}
                </span>
                <span className="font-[family-name:var(--font-display)] text-xl tracking-tight text-ink-text sm:text-2xl">
                  {faq.question}
                </span>
              </span>
              <span
                className={`mt-1 shrink-0 text-xl leading-none text-metal transition-transform duration-200 ${
                  isOpen ? "rotate-45" : ""
                }`}
                aria-hidden
              >
                +
              </span>
            </button>
            <div className={`faq-panel ${isOpen ? "is-open" : ""}`}>
              <p className="max-w-2xl pb-7 pl-11 text-base font-light leading-relaxed text-muted sm:pl-12">
                {faq.answer}
              </p>
            </div>
          </div>
        );
      })}
    </div>
  );
}

"use client";

import { useState } from "react";
import type { Faq } from "@/content/faqs";

export function FaqAccordion({ items }: { items: Faq[] }) {
  const [open, setOpen] = useState<number | null>(0);

  return (
    <div className="space-y-3">
      {items.map((faq, index) => {
        const isOpen = open === index;
        const panelId = `faq-panel-${index}`;
        const buttonId = `faq-button-${index}`;
        return (
          <div
            key={faq.question}
            className={`card transition-colors ${isOpen ? "!border-teal/40" : ""}`}
          >
            <button
              id={buttonId}
              type="button"
              aria-expanded={isOpen}
              aria-controls={panelId}
              onClick={() => setOpen(isOpen ? null : index)}
              className="flex w-full items-start justify-between gap-5 px-5 py-5 text-left sm:px-7"
            >
              <span className="flex gap-4">
                <span className="pt-1 text-xs font-extrabold tracking-[0.14em] text-teal tabular-nums">
                  {String(index + 1).padStart(2, "0")}
                </span>
                <span className="text-lg font-bold tracking-[-0.01em] text-white sm:text-xl">{faq.question}</span>
              </span>
              <span
                className={`mt-0.5 inline-flex h-7 w-7 shrink-0 items-center justify-center rounded-full border border-teal/40 text-lg leading-none text-teal transition-transform duration-200 ${
                  isOpen ? "rotate-45" : ""
                }`}
                aria-hidden
              >
                +
              </span>
            </button>
            <div id={panelId} role="region" aria-labelledby={buttonId} className={`faq-panel ${isOpen ? "is-open" : ""}`}>
              <div>
                <p className="max-w-2xl px-5 pb-6 pl-14 text-base leading-relaxed text-soft sm:px-7 sm:pl-[4.25rem]">
                  {faq.answer}
                </p>
              </div>
            </div>
          </div>
        );
      })}
    </div>
  );
}

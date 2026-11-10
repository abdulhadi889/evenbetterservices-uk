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
          <div key={faq.question}>
            <h3>
              <button
                id={buttonId}
                type="button"
                aria-expanded={isOpen}
                aria-controls={panelId}
                onClick={() => setOpen(isOpen ? null : index)}
                className="flex w-full items-start justify-between gap-4 py-5 text-left"
              >
                <span className="display text-xl text-navy sm:text-2xl">{faq.question}</span>
                <span className="mt-1 text-2xl leading-none text-teal" aria-hidden>
                  {isOpen ? "–" : "+"}
                </span>
              </button>
            </h3>
            <div id={panelId} role="region" aria-labelledby={buttonId} hidden={!isOpen}>
              <p className="max-w-2xl pb-5 text-base leading-relaxed text-muted">{faq.answer}</p>
            </div>
          </div>
        );
      })}
    </div>
  );
}

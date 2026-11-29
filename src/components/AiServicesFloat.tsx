"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useState } from "react";
import { studioDigitalProducts } from "@/content/studio";

const aiItems = studioDigitalProducts.filter(
  (item) =>
    item.kind === "AI & automation" ||
    item.id === "web-applications" ||
    item.id === "saas-products" ||
    item.id === "android-ios-applications",
);

/** Collapsible shortcut to the AI offers; starts closed so it never covers page content. */
export function AiServicesFloat() {
  const pathname = usePathname();
  const [open, setOpen] = useState(false);

  if (pathname.startsWith("/ai-services")) return null;

  return (
    <div className={`ai-float ${open ? "is-open" : "is-closed"}`}>
      <button
        type="button"
        className="ai-float-toggle"
        aria-expanded={open}
        onClick={() => setOpen((value) => !value)}
      >
        <span className="inline-flex items-center gap-2">
          <span className="ai-float-spark" aria-hidden />
          AI services
        </span>
        <span aria-hidden className="text-base leading-none">
          {open ? "−" : "+"}
        </span>
      </button>

      {open ? (
        <div className="ai-float-panel">
          <p className="mb-2 text-xs text-muted">Explore AI &amp; digital — from £99</p>
          <ul className="ai-float-list">
            {aiItems.map((item) => (
              <li key={item.id}>
                <Link href={`/ai-services#${item.id}`} className="ai-float-link">
                  <span style={{ background: item.accent }} className="ai-float-dot" aria-hidden />
                  {item.name}
                </Link>
              </li>
            ))}
          </ul>
          <Link href="/ai-services" className="btn-link mt-3 text-sm">
            All AI services <span className="arrow">→</span>
          </Link>
        </div>
      ) : null}
    </div>
  );
}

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

export function AiServicesFloat() {
  const pathname = usePathname();
  const [open, setOpen] = useState(true);

  if (pathname.startsWith("/ai-services")) return null;

  return (
    <div className={`ai-float ${open ? "is-open" : "is-closed"}`}>
      <button
        type="button"
        className="ai-float-toggle"
        aria-expanded={open}
        onClick={() => setOpen((value) => !value)}
      >
        <span>AI services</span>
        <span aria-hidden>{open ? "−" : "+"}</span>
      </button>

      {open ? (
        <div className="ai-float-panel">
          <p className="ai-float-kicker">Explore AI & digital</p>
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
          <Link href="/ai-services" className="ai-float-all">
            All AI services →
          </Link>
        </div>
      ) : null}
    </div>
  );
}

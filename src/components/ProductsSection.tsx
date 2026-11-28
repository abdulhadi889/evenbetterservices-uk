"use client";

import { useEffect, useRef, useState } from "react";
import { ProductShowcase } from "@/components/ProductShowcase";

export function ProductsSection() {
  const ref = useRef<HTMLElement>(null);
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (reduce) {
      setVisible(true);
      return;
    }
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setVisible(true);
          observer.disconnect();
        }
      },
      { threshold: 0.12 },
    );
    observer.observe(el);
    return () => observer.disconnect();
  }, []);

  return (
    <section id="products" ref={ref} className={`products-section ${visible ? "is-visible" : ""}`}>
      <div className="mx-auto max-w-6xl px-5 py-16 sm:px-8 sm:py-20">
        <div className="products-hero-card">
          <div className="products-hero-copy">
            <p className="text-sm font-medium text-[#34d399]">Products</p>
            <h2 className="display mt-3 text-4xl text-white sm:text-5xl">
              Household and business ranges that feel considered.
            </h2>
            <p className="mt-4 max-w-xl text-base leading-relaxed text-white/65">
              From family essentials to SME compliance packs — practical products connected to the services people already trust us for.
            </p>
            <div className="mt-7 flex flex-wrap gap-3">
              <a href="#household-products" className="btn-brand rounded-full px-5 py-2.5 text-sm font-semibold">
                View household
              </a>
              <a href="#business-products" className="btn-light rounded-full px-5 py-2.5 text-sm font-semibold">
                View business
              </a>
            </div>
          </div>
          <div className="products-hero-stats" aria-hidden>
            <div className="products-stat">
              <p className="products-stat-label">For homes</p>
              <p className="products-stat-value">Essentials</p>
            </div>
            <div className="products-stat">
              <p className="products-stat-label">For teams</p>
              <p className="products-stat-value">Ops packs</p>
            </div>
            <div className="products-stat">
              <p className="products-stat-label">Focus</p>
              <p className="products-stat-value">Value</p>
            </div>
          </div>
        </div>

        <div id="household-products" className="products-block mt-12">
          <div className="mb-5 flex items-end justify-between gap-4">
            <div>
              <h3 className="text-sm font-semibold uppercase tracking-[0.16em] text-[#34d399]">
                Even Better Products
              </h3>
              <p className="mt-2 text-sm text-white/55">Family-friendly goods and everyday household staples.</p>
            </div>
          </div>
          <ProductShowcase group="household" />
        </div>

        <div id="business-products" className="products-block mt-12">
          <div className="mb-5 flex items-end justify-between gap-4">
            <div>
              <h3 className="text-sm font-semibold uppercase tracking-[0.16em] text-[#67e8f9]">
                Even Better Business Products
              </h3>
              <p className="mt-2 text-sm text-white/55">Compliance packs and operational supplies for growing teams.</p>
            </div>
          </div>
          <ProductShowcase group="business" />
        </div>
      </div>
    </section>
  );
}

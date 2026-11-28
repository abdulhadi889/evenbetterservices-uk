"use client";

import { useEffect, useRef, useState, type CSSProperties } from "react";
import { products, type ProductItem } from "@/content/products";

function ProductCard({ item, index }: { item: ProductItem; index: number }) {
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
      { threshold: 0.2 },
    );
    observer.observe(el);
    return () => observer.disconnect();
  }, []);

  return (
    <article
      ref={ref}
      className={`product-card ${visible ? "is-visible" : ""}`}
      style={
        {
          "--accent": item.accent,
          "--delay": `${index * 70}ms`,
        } as CSSProperties
      }
    >
      <div className="product-card-shine" aria-hidden />
      <p className="text-[10px] font-semibold uppercase tracking-[0.16em]" style={{ color: item.accent }}>
        {item.tag}
      </p>
      <h3 className="mt-3 text-lg font-semibold text-white">{item.name}</h3>
      <p className="mt-2 text-sm leading-relaxed text-white/65">{item.blurb}</p>
      <span className="product-card-bar" aria-hidden />
    </article>
  );
}

export function ProductShowcase({
  group,
  className = "",
}: {
  group?: ProductItem["group"];
  className?: string;
}) {
  const items = group ? products.filter((item) => item.group === group) : products;

  return (
    <div className={`grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3 ${className}`}>
      {items.map((item, index) => (
        <ProductCard key={item.id} item={item} index={index} />
      ))}
    </div>
  );
}

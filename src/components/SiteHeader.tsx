"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { type CSSProperties, useEffect, useLayoutEffect, useRef, useState } from "react";
import { BrandLockup } from "@/components/BrandLockup";

const links = [
  { href: "/", label: "Home", match: "home" as const },
  { href: "/services", label: "Services", match: "services" as const },
  { href: "/digital-products", label: "Products", match: "products" as const },
  { href: "/about", label: "About", match: "about" as const },
];

function isActive(pathname: string, match: (typeof links)[number]["match"]) {
  if (match === "home") return pathname === "/";
  if (match === "services") return pathname.startsWith("/services");
  if (match === "products") return pathname.startsWith("/digital-products");
  if (match === "about") return pathname === "/about" || pathname.startsWith("/about/");
  return false;
}

export function SiteHeader() {
  const pathname = usePathname();
  const [open, setOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const [mounted, setMounted] = useState(false);
  const [hoverIndex, setHoverIndex] = useState<number | null>(null);
  const navRef = useRef<HTMLElement>(null);
  const linkRefs = useRef<(HTMLAnchorElement | null)[]>([]);
  const [indicator, setIndicator] = useState({ left: 0, width: 0, ready: false });

  const activeIndex = Math.max(
    0,
    links.findIndex((item) => isActive(pathname, item.match)),
  );
  const focusIndex = hoverIndex ?? activeIndex;

  useEffect(() => {
    setMounted(true);
  }, []);

  useEffect(() => {
    setOpen(false);
  }, [pathname]);

  useEffect(() => {
    let ticking = false;
    const onScroll = () => {
      if (ticking) return;
      ticking = true;
      window.requestAnimationFrame(() => {
        setScrolled(window.scrollY > 12);
        ticking = false;
      });
    };
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useLayoutEffect(() => {
    const update = () => {
      const link = linkRefs.current[focusIndex];
      const nav = navRef.current;
      if (!link || !nav) return;
      const navBox = nav.getBoundingClientRect();
      const linkBox = link.getBoundingClientRect();
      setIndicator({
        left: linkBox.left - navBox.left,
        width: linkBox.width,
        ready: true,
      });
    };
    update();
    window.addEventListener("resize", update);
    return () => window.removeEventListener("resize", update);
  }, [focusIndex, pathname, open]);

  useEffect(() => {
    if (!open) return;
    const onKey = (event: KeyboardEvent) => {
      if (event.key === "Escape") setOpen(false);
    };
    document.body.style.overflow = "hidden";
    window.addEventListener("keydown", onKey);
    return () => {
      document.body.style.overflow = "";
      window.removeEventListener("keydown", onKey);
    };
  }, [open]);

  return (
    <header className={`ebs-nav ${scrolled ? "is-scrolled" : ""} ${mounted ? "is-mounted" : ""}`}>
      <div className="ebs-nav-shell">
        <Link href="/" aria-label="Even Better Services home" className="ebs-nav-brand">
          <BrandLockup size={32} tone="dark" />
        </Link>

        <nav
          ref={navRef}
          className="ebs-nav-rail"
          aria-label="Primary"
          onMouseLeave={() => setHoverIndex(null)}
        >
          <span
            className={`ebs-nav-indicator ${indicator.ready ? "is-ready" : ""} ${
              hoverIndex !== null && hoverIndex !== activeIndex ? "is-hover" : ""
            }`}
            style={{
              transform: `translate3d(${indicator.left}px, -50%, 0)`,
              width: indicator.width,
            }}
            aria-hidden
          />
          {links.map((item, index) => {
            const active = isActive(pathname, item.match);
            const featured = item.match === "services";
            return (
              <Link
                key={item.href}
                href={item.href}
                ref={(node) => {
                  linkRefs.current[index] = node;
                }}
                className={`ebs-nav-link ${active ? "is-active" : ""} ${featured ? "is-featured" : ""}`}
                style={{ "--i": index } as CSSProperties}
                onMouseEnter={() => setHoverIndex(index)}
                onFocus={() => setHoverIndex(index)}
                onBlur={() => setHoverIndex(null)}
              >
                {featured ? (
                  <>
                    <span className="ebs-nav-spark" aria-hidden />
                    <span className="ebs-nav-featured-label">{item.label}</span>
                  </>
                ) : (
                  item.label
                )}
              </Link>
            );
          })}
        </nav>

        <Link href="/contact" className="ebs-nav-cta">
          <span>Talk to us</span>
        </Link>

        <button
          type="button"
          className={`ebs-nav-burger ${open ? "is-open" : ""}`}
          aria-expanded={open}
          aria-label={open ? "Close menu" : "Open menu"}
          onClick={() => setOpen((value) => !value)}
        >
          <i />
          <i />
          <i />
        </button>
      </div>

      <div className={`ebs-nav-overlay ${open ? "is-open" : ""}`} aria-hidden={!open}>
        <div className="ebs-nav-drawer">
          {links.map((item, index) => {
            const featured = item.match === "services";
            return (
              <Link
                key={item.href}
                href={item.href}
                className={`ebs-nav-drawer-link ${featured ? "is-featured" : ""}`}
                style={{ transitionDelay: open ? `${0.05 + index * 0.045}s` : "0s" }}
                onClick={() => setOpen(false)}
              >
                <span className="ebs-nav-drawer-index">0{index + 1}</span>
                {featured ? <span className="ebs-nav-spark" aria-hidden /> : null}
                {featured ? <span className="ebs-nav-featured-label">{item.label}</span> : item.label}
              </Link>
            );
          })}
          <Link
            href="/contact"
            className="ebs-nav-drawer-cta"
            style={{ transitionDelay: open ? "0.24s" : "0s" }}
            onClick={() => setOpen(false)}
          >
            Talk to us
          </Link>
        </div>
      </div>
    </header>
  );
}

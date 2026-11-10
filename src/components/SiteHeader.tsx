"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useState } from "react";
import { BrandLockup } from "@/components/BrandLockup";
import { nav, site } from "@/content/site";

function isActive(pathname: string, href: string) {
  return pathname === href || pathname.startsWith(`${href}/`);
}

export function SiteHeader() {
  const pathname = usePathname();
  const [open, setOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 8);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    setOpen(false);
  }, [pathname]);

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
    <header
      className={`fixed inset-x-0 top-0 z-50 border-b transition ${
        scrolled || open
          ? "border-line bg-[#fffdf8] shadow-[0_10px_30px_rgba(12,35,64,0.08)]"
          : "border-transparent bg-[#fff6ee]"
      }`}
    >
      <div className="shell hidden items-center justify-between py-2 text-sm text-muted md:flex">
        <p>{site.location}</p>
        <p className="flex items-center gap-4">
          <a className="font-semibold text-navy hover:text-teal" href={site.phoneHref}>
            {site.phone}
          </a>
          <a className="font-semibold text-navy hover:text-teal" href={`mailto:${site.email}`}>
            {site.email}
          </a>
        </p>
      </div>
      <div className="shell flex items-center justify-between gap-3 py-3">
        <Link href="/" aria-label="Even Better Services home" className="shrink-0">
          <BrandLockup />
        </Link>

        <nav className="hidden items-center gap-5 text-sm font-semibold text-ink lg:flex" aria-label="Primary">
          {nav.map((item) => {
            const active = isActive(pathname, item.href);
            return (
              <Link
                key={item.href}
                href={item.href}
                aria-current={active ? "page" : undefined}
                className={`rounded-full px-2 py-1 transition hover:text-teal ${
                  active ? "text-teal" : ""
                }`}
              >
                {item.label}
              </Link>
            );
          })}
        </nav>

        <div className="flex items-center gap-2">
          <a href={site.phoneHref} className="btn btn-ghost hidden px-4 md:inline-flex lg:hidden">
            Call
          </a>
          <Link href="/contact" className="btn btn-brand hidden md:inline-flex">
            Get in touch
          </Link>
          <button
            type="button"
            aria-expanded={open}
            aria-controls="mobile-nav"
            className="inline-flex h-12 w-12 items-center justify-center rounded-full border border-line bg-white text-navy lg:hidden"
            onClick={() => setOpen((value) => !value)}
          >
            <span className="sr-only">{open ? "Close menu" : "Open menu"}</span>
            <span className="relative block h-3.5 w-4" aria-hidden>
              <span
                className={`absolute left-0 h-0.5 w-full bg-current transition ${open ? "top-1.5 rotate-45" : "top-0"}`}
              />
              <span className={`absolute left-0 top-1.5 h-0.5 w-full bg-current transition ${open ? "opacity-0" : ""}`} />
              <span
                className={`absolute left-0 h-0.5 w-full bg-current transition ${open ? "top-1.5 -rotate-45" : "top-3"}`}
              />
            </span>
          </button>
        </div>
      </div>

      {open ? (
        <nav
          id="mobile-nav"
          className="fixed inset-x-0 bottom-0 top-[var(--header-h)] overflow-y-auto border-t border-line bg-[#fffdf8] lg:hidden"
          aria-label="Mobile"
        >
          <div className="shell flex flex-col gap-1 py-4">
            <Link href="/" className="rounded-2xl px-3 py-3 text-base font-semibold text-navy hover:bg-white" aria-current={pathname === "/" ? "page" : undefined}>
              Home
            </Link>
            {nav.map((item) => (
              <Link
                key={item.href}
                href={item.href}
                aria-current={isActive(pathname, item.href) ? "page" : undefined}
                className="rounded-2xl px-3 py-3 text-base font-semibold text-navy hover:bg-white"
              >
                {item.label}
              </Link>
            ))}
            <a href={site.phoneHref} className="rounded-2xl px-3 py-3 text-base font-semibold text-teal">
              Call {site.phone}
            </a>
            <Link href="/contact" className="btn mt-2 inline-flex btn-brand">
              Get in touch
            </Link>
          </div>
        </nav>
      ) : null}
    </header>
  );
}

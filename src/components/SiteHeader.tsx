"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { type CSSProperties, useEffect, useLayoutEffect, useRef, useState } from "react";
import { BrandLockup } from "@/components/BrandLockup";
import {
  businessServices,
  getServiceHref,
  isExternalService,
  softwareServices,
  type Service,
} from "@/content/services";

const links = [
  { href: "/", label: "Home", match: "home" as const },
  { href: "/services", label: "Services", match: "services" as const },
  { href: "/digital-products", label: "Products", match: "products" as const },
  { href: "/about", label: "About", match: "about" as const },
];

const servicesIndex = links.findIndex((item) => item.match === "services");

function serviceLabel(name: string) {
  return name.replace(/^Even Better\s+/i, "");
}

function ServiceMenuLink({
  service,
  className,
  onClick,
}: {
  service: Service;
  className: string;
  onClick?: () => void;
}) {
  const style = { "--accent": service.accent } as CSSProperties;
  const content = (
    <>
      <span className="ebs-service-dot" aria-hidden />
      <span className="ebs-service-copy">
        <span className="ebs-service-name">{serviceLabel(service.name)}</span>
        <span className="ebs-service-short">{service.short}</span>
      </span>
    </>
  );

  if (isExternalService(service)) {
    return (
      <a
        href={getServiceHref(service)}
        target="_blank"
        rel="noopener noreferrer"
        className={className}
        style={style}
        title={service.name}
        onClick={onClick}
      >
        {content}
      </a>
    );
  }

  return (
    <Link href={getServiceHref(service)} className={className} style={style} title={service.name} onClick={onClick}>
      {content}
    </Link>
  );
}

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
  const [servicesOpen, setServicesOpen] = useState(false);
  const servicesCloseTimer = useRef<number | null>(null);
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

  const showServices = () => {
    if (servicesCloseTimer.current) window.clearTimeout(servicesCloseTimer.current);
    setServicesOpen(true);
    setHoverIndex(servicesIndex);
  };

  const hideServices = () => {
    if (servicesCloseTimer.current) window.clearTimeout(servicesCloseTimer.current);
    servicesCloseTimer.current = window.setTimeout(() => {
      setServicesOpen(false);
      setHoverIndex((current) => (current === servicesIndex ? null : current));
    }, 280);
  };

  useEffect(() => {
    setOpen(false);
    setServicesOpen(false);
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
    if (!open && !servicesOpen) return;
    const onKey = (event: KeyboardEvent) => {
      if (event.key !== "Escape") return;
      setOpen(false);
      setServicesOpen(false);
    };
    if (open) document.body.style.overflow = "hidden";
    window.addEventListener("keydown", onKey);
    return () => {
      document.body.style.overflow = "";
      window.removeEventListener("keydown", onKey);
    };
  }, [open, servicesOpen]);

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
          onMouseLeave={() => {
            setHoverIndex((current) => (current === servicesIndex ? current : null));
            hideServices();
          }}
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
                className={`ebs-nav-link ${active ? "is-active" : ""} ${featured ? "is-featured" : ""} ${
                  featured && servicesOpen ? "is-open" : ""
                }`}
                style={{ "--i": index } as CSSProperties}
                aria-expanded={featured ? servicesOpen : undefined}
                aria-haspopup={featured ? "true" : undefined}
                onMouseEnter={() => {
                  setHoverIndex(index);
                  if (featured) showServices();
                  else setServicesOpen(false);
                }}
                onFocus={() => {
                  setHoverIndex(index);
                  if (featured) showServices();
                }}
                onBlur={(event) => {
                  if (!featured) {
                    setHoverIndex(null);
                    return;
                  }
                  const next = event.relatedTarget;
                  const panel = event.currentTarget.closest("header")?.querySelector(".ebs-services-panel");
                  if (next instanceof Node && panel?.contains(next)) return;
                  hideServices();
                }}
              >
                {featured ? (
                  <>
                    <span className="ebs-nav-spark" aria-hidden />
                    <span className="ebs-nav-featured-label">{item.label}</span>
                    <span className="ebs-nav-caret" aria-hidden />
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

      <div
        className={`ebs-services-panel ${servicesOpen ? "is-open" : ""}`}
        onMouseEnter={showServices}
        onMouseLeave={hideServices}
        onBlur={(event) => {
          const next = event.relatedTarget;
          if (next instanceof Node && event.currentTarget.contains(next)) return;
          hideServices();
        }}
      >
        <div className="ebs-services-panel-head">
          <p>All services</p>
          <Link href="/services" onClick={() => setServicesOpen(false)}>
            View all services →
          </Link>
        </div>
        <div className="ebs-services-cols">
          <section>
            <h2>Software & AI</h2>
            <div className="ebs-services-grid">
              {softwareServices.map((service) => (
                <ServiceMenuLink
                  key={service.slug}
                  service={service}
                  className="ebs-service-link"
                  onClick={() => setServicesOpen(false)}
                />
              ))}
            </div>
          </section>
          <section>
            <h2>Everyday services</h2>
            <div className="ebs-services-grid">
              {businessServices.map((service) => (
                <ServiceMenuLink
                  key={service.slug}
                  service={service}
                  className="ebs-service-link"
                  onClick={() => setServicesOpen(false)}
                />
              ))}
            </div>
          </section>
        </div>
      </div>

      <div className={`ebs-nav-overlay ${open ? "is-open" : ""}`} aria-hidden={!open}>
        <div className="ebs-nav-drawer">
          {links.map((item, index) => {
            const featured = item.match === "services";
            return (
              <div key={item.href}>
                <Link
                  href={item.href}
                  className={`ebs-nav-drawer-link ${featured ? "is-featured" : ""}`}
                  style={{ transitionDelay: open ? `${0.05 + index * 0.045}s` : "0s" }}
                  onClick={() => setOpen(false)}
                >
                  <span className="ebs-nav-drawer-index">0{index + 1}</span>
                  {featured ? <span className="ebs-nav-spark" aria-hidden /> : null}
                  {featured ? <span className="ebs-nav-featured-label">{item.label}</span> : item.label}
                </Link>
                {featured ? (
                  <div className="ebs-drawer-services">
                    {[...softwareServices, ...businessServices].map((service) => (
                      <ServiceMenuLink
                        key={service.slug}
                        service={service}
                        className="ebs-drawer-service"
                        onClick={() => setOpen(false)}
                      />
                    ))}
                  </div>
                ) : null}
              </div>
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

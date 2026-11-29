import Link from "next/link";
import type { CSSProperties } from "react";
import { HeroRibbons } from "@/components/HeroRibbons";
import { ServiceIcon } from "@/components/ServiceIcon";
import { ServiceNavLink } from "@/components/ServiceNavLink";
import {
  businessServices,
  serviceShortName,
  services,
  softwareServices,
  type Service,
} from "@/content/services";

function ServiceTile({ service, index }: { service: Service; index: number }) {
  return (
    <ServiceNavLink
      service={service}
      className="tile"
      style={{ "--accent": service.accent, "--i": index } as CSSProperties}
      title={service.short}
    >
      {service.statusLabel ? <span className="tile-badge">Soon</span> : null}
      <span className="icon-plate">
        <ServiceIcon slug={service.slug} className="h-6 w-6" />
      </span>
      <span className="tile-label">{serviceShortName(service)}</span>
    </ServiceNavLink>
  );
}

const groups = [
  { title: "Software & AI", items: softwareServices },
  { title: "Everyday services", items: businessServices },
];

export function HeroStage() {
  return (
    <section className="hero">
      <HeroRibbons />

      <div className="shell relative text-center">
        <div className="hero-enter">
          <p className="hero-kicker">Greater Manchester. UK-wide support.</p>
          <h1 className="hero-title">
            Your next chapter.
            <br />
            <span className="text-gradient">Even better.</span>
          </h1>
          <p className="hero-lead">
            Software, AI and everyday support for businesses, individuals and families. Based in Greater
            Manchester. Serving the UK.
          </p>
          <div className="mt-9 flex flex-wrap items-center justify-center gap-3 sm:gap-4">
            <a href="#services" className="btn btn-primary btn-lg">
              Explore services
              <span className="arrow" aria-hidden>
                →
              </span>
            </a>
            <Link href="/ai-services" className="btn btn-outline btn-lg">
              Discover AI
            </Link>
          </div>
        </div>
      </div>

      <div className="hero-services shell" aria-label={`All ${services.length} services`}>
        {groups.map((group, groupIndex) => {
          // Stagger tiles across both rows; the first row ends with the "All services" tile.
          const offset = groupIndex === 0 ? 0 : softwareServices.length + 1;
          return (
          <div key={group.title} className="hero-group">
            <div className="hero-group-head">
              <h2>{group.title}</h2>
              <span className="count">{group.items.length}</span>
              <span aria-hidden />
            </div>
            <div className="tile-grid">
              {group.items.map((service, index) => (
                <ServiceTile key={service.slug} service={service} index={offset + index} />
              ))}
              {groupIndex === 0 ? (
                <Link
                  href="/services"
                  className="tile tile-all"
                  style={{ "--i": group.items.length } as CSSProperties}
                >
                  <span className="icon-plate">
                    <svg
                      className="h-6 w-6"
                      viewBox="0 0 24 24"
                      fill="none"
                      stroke="currentColor"
                      strokeWidth="1.6"
                      strokeLinecap="round"
                      aria-hidden
                    >
                      <rect x="4" y="4" width="6.5" height="6.5" rx="1.6" />
                      <rect x="13.5" y="4" width="6.5" height="6.5" rx="1.6" />
                      <rect x="4" y="13.5" width="6.5" height="6.5" rx="1.6" />
                      <path d="M16.75 14v5.5M14 16.75h5.5" />
                    </svg>
                  </span>
                  <span className="tile-label">All services →</span>
                </Link>
              ) : null}
            </div>
          </div>
          );
        })}
      </div>
    </section>
  );
}

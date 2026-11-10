import { ServiceLogo } from "@/components/ServiceIcon";
import { ServiceNavLink } from "@/components/ServiceNavLink";
import { isExternalService, type Service } from "@/content/services";

export function ServiceGrid({ services }: { services: Service[] }) {
  return (
    <ul className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3">
      {services.map((service, index) => (
        <li key={service.slug} className="rise" style={{ animationDelay: `${index * 40}ms` }}>
          <ServiceNavLink
            service={service}
            className="lift group flex h-full flex-col rounded-3xl border border-line bg-white/90 p-5 shadow-[0_12px_32px_rgba(12,35,64,0.06)] sm:p-6"
          >
            <span className="flex items-center justify-between gap-3">
              <ServiceLogo slug={service.slug} accent={service.accent} />
              <span className="text-xs font-bold tracking-[0.16em] text-muted">
                {String(index + 1).padStart(2, "0")}
              </span>
            </span>
            <span
              aria-hidden
              className="mt-5 h-1.5 w-14 rounded-full"
              style={{ background: service.accent }}
            />
            <h3 className="display mt-4 text-[1.65rem] text-navy">{service.name}</h3>
            <p className="mt-2 flex-1 text-sm leading-relaxed text-muted">{service.short}</p>
            <span className="mt-5 text-sm font-bold text-navy group-hover:text-teal">
              {isExternalService(service) ? "Visit training site" : "View service"}
              <span aria-hidden> →</span>
            </span>
          </ServiceNavLink>
        </li>
      ))}
    </ul>
  );
}

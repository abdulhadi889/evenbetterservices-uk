import { FadeIn } from "@/components/FadeIn";
import { ServiceGrid } from "@/components/ServiceGrid";
import { services } from "@/content/services";

/** The four live businesses in one simple grid. */
export function ServiceCatalog() {
  return (
    <div>
      <FadeIn className="flex flex-col gap-4 lg:flex-row lg:items-end lg:justify-between">
        <div className="max-w-2xl">
          <p className="eyebrow">Our businesses · {services.length}</p>
          <h2 className="display mt-4 text-4xl sm:text-5xl">
            Four brands. <span className="text-gradient">One trusted team.</span>
          </h2>
        </div>
        <p className="max-w-md text-base leading-relaxed text-muted">
          Training, business growth, everyday products and AI — open any card for the full detail.
        </p>
      </FadeIn>
      <div className="mt-10">
        <ServiceGrid services={services} />
      </div>
    </div>
  );
}

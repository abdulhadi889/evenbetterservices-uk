import Image from "next/image";
import type { CSSProperties } from "react";

const images: Record<string, string> = {
  "ai-solutions": "/services/ai-solutions.jpg",
  "machine-learning": "/services/machine-learning.jpg",
  "computer-vision": "/services/computer-vision.jpg",
  "embedded-systems": "/services/embedded-systems.jpg",
  "software-development": "/services/software-development.jpg",
  "web-apps": "/services/web-apps.jpg",
  "mobile-apps": "/services/mobile-apps.jpg",
  "cloud-devops": "/services/cloud-devops.jpg",
  training: "/services/training.jpg",
  "business-development": "/services/business-development.jpg",
  holidays: "/services/holidays.jpg",
  "care-homes": "/services/care-homes.jpg",
  "business-products": "/services/business-products.jpg",
  "business-services": "/services/business-services.jpg",
  agency: "/services/agency.jpg",
  products: "/services/products.jpg",
  utilities: "/services/utilities.jpg",
};

/** Real service photograph with a light hover motion only. */
export function ServiceVisual({ slug, accent }: { slug: string; accent: string }) {
  const src = images[slug] ?? images["ai-solutions"];

  return (
    <div className="service-visual" style={{ "--accent": accent } as CSSProperties} aria-hidden>
      <Image
        className="service-visual-photo"
        src={src}
        alt=""
        fill
        sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 33vw"
        quality={65}
      />
      <div className="service-visual-veil" />
    </div>
  );
}

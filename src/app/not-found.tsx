import Link from "next/link";
import { HeroRibbons } from "@/components/HeroRibbons";

export default function NotFound() {
  return (
    <section className="page-hero">
      <HeroRibbons />
      <div className="shell relative py-24 sm:py-32">
        <p className="eyebrow">404</p>
        <h1 className="page-hero-title mt-4">
          That page is <span className="text-gradient">not here.</span>
        </h1>
        <p className="lead mt-5 max-w-lg">
          The link may be out of date. The services, pricing and contact pages are the useful places to continue.
        </p>
        <div className="mt-9 flex flex-wrap gap-3">
          <Link href="/" className="btn btn-primary">
            Back home
          </Link>
          <Link href="/services" className="btn btn-outline">
            Browse services
          </Link>
        </div>
      </div>
    </section>
  );
}

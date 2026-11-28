import Link from "next/link";

export default function NotFound() {
  return (
    <section className="shell py-20">
      <p className="eyebrow">404</p>
      <h1 className="display mt-3 text-5xl text-navy">That page is not here.</h1>
      <p className="mt-4 max-w-lg text-muted">The link may be out of date. The services, pricing and contact pages are the useful places to continue.</p>
      <div className="mt-8 flex flex-wrap gap-3">
        <Link href="/" className="btn inline-flex btn-brand">
          Back home
        </Link>
        <Link href="/services" className="btn inline-flex btn-ghost">
          Browse services
        </Link>
      </div>
    </section>
  );
}

import Link from "next/link";
import { HeroRibbons } from "@/components/HeroRibbons";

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
            Training, Business, EBST and EBP under one trusted team. Based in Greater Manchester. Serving the UK.
          </p>
          <div className="mt-9 flex flex-wrap items-center justify-center gap-3 sm:gap-4">
            <a href="#services" className="btn btn-primary btn-lg">
              Explore businesses
              <span className="arrow" aria-hidden>
                →
              </span>
            </a>
            <Link href="/contact" className="btn btn-outline btn-lg">
              Talk to us
            </Link>
          </div>
        </div>
      </div>
    </section>
  );
}

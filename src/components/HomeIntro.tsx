import { FadeIn } from "@/components/FadeIn";

/** Short supporting band on the home page. */
export function HomeIntro({ paragraph }: { paragraph: string }) {
  return (
    <section className="section section-glow">
      <div className="shell">
        <FadeIn className="mx-auto max-w-3xl text-center">
          <p className="eyebrow is-violet">Why Even Better</p>
          <h2 className="display mt-4 text-4xl sm:text-5xl">
            Clear brands. <span className="text-gradient-violet">Clear support.</span>
          </h2>
          <p className="lead mt-5">{paragraph}</p>
        </FadeIn>
      </div>
    </section>
  );
}

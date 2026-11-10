"use client";

/** Muted looping video wash behind Three.js hero. */
export function HeroAtmosphere() {
  return (
    <div className="pointer-events-none absolute inset-0 overflow-hidden" aria-hidden>
      <video
        className="absolute inset-0 h-full w-full object-cover opacity-35 mix-blend-screen"
        autoPlay
        muted
        loop
        playsInline
        preload="metadata"
        poster=""
      >
        <source src="/media/hero-atmosphere.mp4" type="video/mp4" />
      </video>
      <div className="absolute inset-0 bg-gradient-to-r from-ink via-ink/70 to-transparent" />
      <div className="absolute inset-0 bg-gradient-to-t from-ink via-transparent to-ink/40" />
    </div>
  );
}

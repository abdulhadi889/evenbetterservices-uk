"use client";

import { useEffect, useRef } from "react";
import gsap from "gsap";
import { Button } from "@/components/Button";
import { HeroAtmosphere } from "@/components/HeroAtmosphere";
import { homeIntro, site } from "@/content/site";
import { prefersReducedMotion } from "@/lib/motion";

export function HomeHero() {
  const rootRef = useRef<HTMLElement>(null);

  useEffect(() => {
    const root = rootRef.current;
    if (!root) return;

    const targets = root.querySelectorAll(".hero-animate");
    if (prefersReducedMotion()) {
      gsap.set(targets, { opacity: 1, y: 0, clearProps: "transform" });
      return;
    }

    gsap.set(targets, { opacity: 0, y: 28 });

    const play = () => {
      gsap.to(targets, {
        opacity: 1,
        y: 0,
        duration: 0.9,
        stagger: 0.1,
        ease: "power3.out",
        delay: 0.05,
      });
    };

    const onDone = () => play();
    window.addEventListener("ebs:intro-done", onDone);

    // Fallback if intro already finished / skipped
    const fallback = window.setTimeout(play, 4500);

    return () => {
      window.removeEventListener("ebs:intro-done", onDone);
      window.clearTimeout(fallback);
    };
  }, []);

  return (
    <section
      ref={rootRef}
      className="relative min-h-[78vh] overflow-hidden border-b border-line sm:min-h-[84vh]"
    >
      <HeroAtmosphere />
      <div className="relative mx-auto flex max-w-6xl flex-col justify-center px-5 py-20 sm:px-8 sm:py-28">
        <p className="hero-animate text-[11px] font-semibold uppercase tracking-[0.24em] text-teal">
          {site.domain}
        </p>
        <h1 className="hero-animate display-title mt-5 max-w-3xl text-4xl text-navy sm:text-5xl lg:text-[3.5rem]">
          {homeIntro.title}
        </h1>
        <div className="hero-animate mt-7 max-w-2xl space-y-4 text-base leading-relaxed text-[var(--text)] sm:text-lg">
          {homeIntro.paragraphs.map((paragraph) => (
            <p key={paragraph}>{paragraph}</p>
          ))}
        </div>
        <div className="hero-animate mt-10 flex flex-wrap gap-3">
          <Button href="/services">Explore services</Button>
          <Button href="/contact" variant="secondary">
            Get in touch
          </Button>
        </div>
      </div>
      <div
        aria-hidden
        className="pointer-events-none absolute inset-x-0 bottom-0 h-24 bg-gradient-to-t from-white to-transparent"
      />
    </section>
  );
}

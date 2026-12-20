"use client";

import { useEffect, useRef } from "react";
import type { gsap } from "gsap";

export function HeroMotion({ children }: { children: React.ReactNode }) {
  const ref = useRef<HTMLDivElement>(null);
  useEffect(() => {
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    let cancelled = false;
    let timeline: gsap.core.Timeline | undefined;
    import("gsap").then(({ gsap: instance }) => {
      if (cancelled || !ref.current) return;
      timeline = instance.timeline({ defaults: { ease: "power3.out" } });
      timeline.fromTo("[data-hero-reveal]", { y: 24, autoAlpha: 0 }, { y: 0, autoAlpha: 1, duration: .65, stagger: .08 })
        .fromTo("[data-hero-line]", { scaleX: 0 }, { scaleX: 1, duration: .7, transformOrigin: "left center" }, "-=.45")
        .fromTo("[data-hero-panel]", { y: 18, autoAlpha: 0 }, { y: 0, autoAlpha: 1, duration: .65 }, "-=.45");
    });
    return () => { cancelled = true; timeline?.kill(); };
  }, []);
  return <div ref={ref}>{children}</div>;
}

export function ScrollLine() {
  const ref = useRef<HTMLDivElement>(null);
  useEffect(() => {
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    let cancelled = false;
    let tween: gsap.core.Tween | undefined;
    Promise.all([import("gsap"), import("gsap/ScrollTrigger")]).then(([{ gsap: instance }, { ScrollTrigger }]) => {
      if (cancelled || !ref.current) return;
      instance.registerPlugin(ScrollTrigger);
      tween = instance.fromTo(ref.current, { scaleY: 0 }, { scaleY: 1, ease: "none", scrollTrigger: { trigger: ref.current, start: "top 80%", end: "bottom 55%", scrub: 0.8 } });
    });
    return () => { cancelled = true; tween?.scrollTrigger?.kill(); tween?.kill(); };
  }, []);
  return <div ref={ref} aria-hidden="true" className="absolute left-[1.06rem] top-5 h-[calc(100%-2.5rem)] w-px origin-top bg-copper/50" />;
}
"use client";

import { useEffect, useRef } from "react";

/**
 * Lightweight scroll reveal. Content is visible by default for LCP/SEO, then
 * enhanced with GSAP only when the section approaches the viewport and the
 * browser is idle. Falls back silently if reduced motion is preferred.
 */
export function Reveal({ children, className = "", delay = 0 }: { children: React.ReactNode; className?: string; delay?: number }) {
  const ref = useRef<HTMLDivElement>(null);
  useEffect(() => {
    const element = ref.current;
    if (!element || window.matchMedia("(prefers-reduced-motion: reduce)").matches || !("IntersectionObserver" in window)) return;
    let cleanup: (() => void) | undefined;
    let cancelled = false;
    const observer = new IntersectionObserver((entries) => {
      if (!entries.some((entry) => entry.isIntersecting)) return;
      observer.disconnect();
      const run = () => {
        Promise.all([import("gsap"), import("gsap/ScrollTrigger")]).then(([{ gsap }, { ScrollTrigger }]) => {
          if (cancelled || !element.isConnected) return;
          gsap.registerPlugin(ScrollTrigger);
          const tween = gsap.fromTo(element, { autoAlpha: 0, y: 26 }, { autoAlpha: 1, y: 0, duration: .65, delay: Math.min(delay, .12), ease: "power3.out", overwrite: true });
          cleanup = () => { tween.scrollTrigger?.kill(); tween.kill(); };
        });
      };
      if ("requestIdleCallback" in window) window.requestIdleCallback(run, { timeout: 900 });
      else globalThis.setTimeout(run, 120);
    }, { rootMargin: "180px 0px" });
    observer.observe(element);
    return () => { cancelled = true; observer.disconnect(); cleanup?.(); };
  }, [delay]);
  return <div ref={ref} className={className}>{children}</div>;
}

export function StaggerReveal({ children, className = "" }: { children: React.ReactNode; className?: string }) {
  const ref = useRef<HTMLDivElement>(null);
  useEffect(() => {
    const element = ref.current;
    if (!element || window.matchMedia("(prefers-reduced-motion: reduce)").matches || !("IntersectionObserver" in window)) return;
    let cleanup: (() => void) | undefined;
    let cancelled = false;
    const observer = new IntersectionObserver((entries) => {
      if (!entries.some((entry) => entry.isIntersecting)) return;
      observer.disconnect();
      const run = () => {
        Promise.all([import("gsap"), import("gsap/ScrollTrigger")]).then(([{ gsap }, { ScrollTrigger }]) => {
          if (cancelled || !element.isConnected) return;
          gsap.registerPlugin(ScrollTrigger);
          const tween = gsap.fromTo(element.children, { autoAlpha: 0, y: 22 }, { autoAlpha: 1, y: 0, duration: .55, stagger: .07, ease: "power3.out", overwrite: true });
          cleanup = () => { tween.scrollTrigger?.kill(); tween.kill(); };
        });
      };
      if ("requestIdleCallback" in window) window.requestIdleCallback(run, { timeout: 900 });
      else globalThis.setTimeout(run, 120);
    }, { rootMargin: "160px 0px" });
    observer.observe(element);
    return () => { cancelled = true; observer.disconnect(); cleanup?.(); };
  }, []);
  return <div ref={ref} className={className}>{children}</div>;
}
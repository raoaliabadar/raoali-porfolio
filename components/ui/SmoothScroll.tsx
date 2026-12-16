"use client";

import "lenis/dist/lenis.css";
import { useEffect } from "react";

/**
 * Lenis smooth scrolling, synced with GSAP ScrollTrigger. Runs on every device, phones included
 * (syncTouch smooths finger scrolling too), and also when the OS asks for reduced motion:
 * the owner checks the site on a phone with animations turned off and wants it smooth there.
 * Lenis + GSAP are loaded lazily once the browser is idle, so they never compete
 * with the first paint / hydration.
 */
export function SmoothScroll() {
  useEffect(() => {
    let cancelled = false;
    let cleanup = () => {};

    const init = async () => {
      const [{ default: Lenis }, { default: gsap }, { ScrollTrigger }] = await Promise.all([
        import("lenis"),
        import("gsap"),
        import("gsap/ScrollTrigger"),
      ]);
      if (cancelled) return;
      gsap.registerPlugin(ScrollTrigger);

      // anchors: smooth-scroll in-page links (sections already set scroll-margin-top)
      const lenis = new Lenis({
        anchors: true,
        autoRaf: false,
        lerp: 0.12,
        syncTouch: true, // smooth finger scrolling on phones/tablets as well
        syncTouchLerp: 0.09,
        touchInertiaExponent: 1.6,
        respectReducedMotion: false, // Lenis would otherwise turn itself off under reduced motion
      });
      lenis.on("scroll", ScrollTrigger.update);
      const tick = (time: number) => lenis.raf(time * 1000);
      gsap.ticker.add(tick);
      gsap.ticker.lagSmoothing(0);
      // Let other features (the panda assistant's section navigation) scroll through Lenis.
      window.__lenis = lenis;

      cleanup = () => {
        gsap.ticker.remove(tick);
        if (window.__lenis === lenis) delete window.__lenis;
        lenis.destroy();
      };
    };

    const hasIdle = typeof window.requestIdleCallback === "function";
    const handle = hasIdle
      ? window.requestIdleCallback(() => void init(), { timeout: 2000 })
      : window.setTimeout(() => void init(), 600);

    return () => {
      cancelled = true;
      if (hasIdle) window.cancelIdleCallback(handle);
      else window.clearTimeout(handle);
      cleanup();
    };
  }, []);

  return null;
}

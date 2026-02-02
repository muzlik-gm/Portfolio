"use client";

import { useEffect, useRef } from "react";
import Lenis from "lenis";

export function useSmoothScroll() {
  const lenisRef = useRef<Lenis | null>(null);

  useEffect(() => {
    // Initialize Lenis with performance optimizations
    const lenis = new Lenis({
      duration: 0.8,
      easing: (t) => Math.min(1, 1.001 - Math.pow(2, -10 * t)),
      smoothWheel: true,
      infinite: false,
      touchMultiplier: 1.5,
      wheelMultiplier: 0.8,
    });

    lenisRef.current = lenis;

    // Throttled animation frame loop
    let rafId: number;
    let lastTime = 0;
    const throttle = 16; // ~60fps

    function raf(time: number) {
      if (time - lastTime >= throttle) {
        lenis.raf(time);
        lastTime = time;
      }
      rafId = requestAnimationFrame(raf);
    }

    rafId = requestAnimationFrame(raf);

    // Cleanup
    return () => {
      cancelAnimationFrame(rafId);
      lenis.destroy();
      lenisRef.current = null;
    };
  }, []);

  return lenisRef;
}
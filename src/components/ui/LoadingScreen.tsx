"use client";

import { useEffect, useRef, useState } from "react";
import PulseRoll from "@/components/originkit/ui/pulse-roll";

/**
 * Full-page loading screen themed to the site palette:
 * cream background (#fafaf9), Rose Taupe discs (#8b635c), Ecru highlights (#dcbf85).
 *
 * Shows immediately on page load, then fades out once the page has finished
 * loading (window "load") — with a minimum display time so the animation is
 * actually seen, and a hard safety cap so it can never get stuck.
 */
export default function LoadingScreen() {
  // "show" -> visible | "fade" -> transitioning out | "done" -> unmounted
  const [phase, setPhase] = useState<"show" | "fade" | "done">("show");

  const MIN_DISPLAY_MS = 2000; // always let the pulse play at least once
  const MAX_DISPLAY_MS = 5000; // never trap the user behind the loader

  const mountedAtRef = useRef(Date.now());

  // Wait for page load (or bail out via safety timeout), then fade.
  useEffect(() => {
    mountedAtRef.current = Date.now();

    let exitTimer: ReturnType<typeof setTimeout> | undefined;
    let safety: ReturnType<typeof setTimeout> | undefined;

    const scheduleExit = () => {
      const elapsed = Date.now() - mountedAtRef.current;
      const wait = Math.max(0, MIN_DISPLAY_MS - elapsed);
      exitTimer = setTimeout(() => {
        setPhase((c) => (c === "show" ? "fade" : c));
      }, wait);
    };

    if (document.readyState === "complete") {
      scheduleExit();
    } else {
      window.addEventListener("load", scheduleExit, { once: true });
    }
    safety = setTimeout(scheduleExit, MAX_DISPLAY_MS);

    return () => {
      window.removeEventListener("load", scheduleExit);
      if (exitTimer) clearTimeout(exitTimer);
      if (safety) clearTimeout(safety);
    };
  }, []);

  // After the fade transition completes, unmount (frees the WebGL context).
  useEffect(() => {
    if (phase !== "fade") return;
    const t = setTimeout(() => setPhase("done"), 750);
    return () => clearTimeout(t);
  }, [phase]);

  if (phase === "done") return null;

  return (
    <div
      aria-hidden="true"
      className={`fixed inset-0 z-[100] flex flex-col items-center justify-center transition-opacity duration-700 ease-out ${
        phase === "fade" ? "pointer-events-none opacity-0" : "opacity-100"
      }`}
      style={{ background: "var(--background)" }}
    >
      <PulseRoll
        background="transparent"
        baseColor="#8b635c" // Rose Taupe
        accentColor="#dcbf85" // Ecru
        speed={62}
        distance={17}
        pulse={{ count: 9, spacing: 110, minSize: 28, stagger: 230 }}
        style={{ position: "absolute", inset: 0, minWidth: 0, minHeight: 0 }}
      />

      <div
        className={`absolute inset-x-0 bottom-[14%] z-10 flex flex-col items-center transition-all duration-700 ease-out ${
          phase === "fade" ? "translate-y-2 opacity-0" : "opacity-100"
        }`}
      >
        <span
          className="text-5xl font-bold tracking-tight sm:text-6xl"
          style={{ color: "var(--foreground)" }}
        >
          Hamza
        </span>
        <span
          className="mt-4 text-xs font-medium uppercase tracking-[0.35em]"
          style={{ color: "var(--accent)" }}
        >
          Loading
        </span>
      </div>
    </div>
  );
}
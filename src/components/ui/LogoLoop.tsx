"use client";

import React, { useCallback, useEffect, useMemo, useRef, useState } from 'react';

interface Logo {
  node?: React.ReactNode;
  src?: string;
  alt?: string;
  title?: string;
  href?: string;
}

interface LogoLoopProps {
  logos: Logo[];
  /** Scroll speed in pixels per second (constant on every screen size). */
  speed?: number;
  direction?: 'left' | 'right' | 'up' | 'down';
  logoHeight?: number;
  gap?: number;
  /** Pause the loop while the pointer hovers it (default: true). */
  pauseOnHover?: boolean;
  scaleOnHover?: boolean;
  fadeOut?: boolean;
  fadeOutColor?: string;
  ariaLabel?: string;
}

/**
 * How many times the logo set is repeated inside the track.
 * The animation translates the track by -50%, which is exactly half of these
 * repeats, so the loop stays seamless on any viewport width.
 */
const REPEATS = 8;

export default function LogoLoop({
  logos,
  speed = 40,
  direction = 'left',
  logoHeight = 48,
  gap = 40,
  pauseOnHover = true,
  scaleOnHover = false,
  fadeOut = false,
  fadeOutColor = 'var(--background)',
  ariaLabel = 'Logo carousel'
}: LogoLoopProps) {
  const isHorizontal = direction === 'left' || direction === 'right';
  const trackRef = useRef<HTMLDivElement>(null);
  const [duration, setDuration] = useState<number | null>(null);

  const repeatedLogos = useMemo(
    () => Array.from({ length: REPEATS }, () => logos).flat(),
    [logos]
  );

  // Turn the requested speed (px/s) into an animation duration, so the marquee
  // travels at the same real speed regardless of how wide the track is.
  const measure = useCallback(() => {
    const track = trackRef.current;
    if (!track || speed <= 0) {
      setDuration(null);
      return;
    }

    // One full loop moves the track by half of its length, so measure the gap
    // between the first item and its counterpart in the second half. Real
    // boxes are used instead of scrollWidth because the page applies a CSS
    // `zoom`, which makes layout pixels and visible pixels differ.
    const items = track.children;
    const start = items[0]?.getBoundingClientRect();
    const halfway = items[Math.floor(items.length / 2)]?.getBoundingClientRect();
    if (!start || !halfway) {
      setDuration(null);
      return;
    }

    const loopDistance = isHorizontal
      ? Math.abs(halfway.left - start.left)
      : Math.abs(halfway.top - start.top);

    if (loopDistance <= 0) {
      setDuration(null);
      return;
    }

    const next = loopDistance / speed;
    // Only update when the value meaningfully changed, so the ResizeObserver
    // never causes a redundant render.
    setDuration((prev) => (prev !== null && Math.abs(prev - next) < 0.01 ? prev : next));
  }, [isHorizontal, speed]);

  useEffect(() => {
    measure();

    // The icons load asynchronously, so the track keeps changing width right
    // after mount. A ResizeObserver re-runs the measurement until the layout
    // settles, which keeps the on-screen speed exactly at `speed` px/s.
    const track = trackRef.current;
    const frame = requestAnimationFrame(measure);

    let observer: ResizeObserver | undefined;
    if (track && typeof ResizeObserver !== 'undefined') {
      observer = new ResizeObserver(measure);
      observer.observe(track);
    }

    return () => {
      cancelAnimationFrame(frame);
      observer?.disconnect();
    };
  }, [measure]);

  // The loop stays paused until the track width is known, which avoids a
  // one-frame jump from a stale distance.
  const isAnimated = duration !== null;

  return (
    <div
      className={`relative w-full h-full overflow-hidden ${pauseOnHover ? 'logo-loop-pausable' : ''}`}
      aria-label={ariaLabel}
    >
      <div
        ref={trackRef}
        className={`flex ${isHorizontal ? 'flex-row w-max' : 'flex-col w-full'} ${
          isAnimated ? (isHorizontal ? 'logo-loop-animate' : 'logo-loop-animate-vertical') : ''
        }`}
        style={
          isAnimated
            ? {
                animationDuration: `${duration}s`,
                animationDirection: direction === 'right' || direction === 'down' ? 'reverse' : 'normal',
                willChange: 'transform',
              }
            : undefined
        }
      >
        {repeatedLogos.map((logo, index) => (
          <div
            key={index}
            className={`flex-shrink-0 flex items-center justify-center ${
              scaleOnHover ? 'hover:scale-110 transition-transform duration-200' : ''
            }`}
            style={{
              height: `${logoHeight}px`,
              width: isHorizontal ? 'auto' : '100%',
              paddingRight: isHorizontal ? `${gap}px` : 0,
              paddingBottom: isHorizontal ? 0 : `${gap}px`
            }}
          >
            {logo.href ? (
              <a
                href={logo.href}
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center justify-center h-full"
                title={logo.title || logo.alt}
              >
                {logo.node ? (
                  <div className="text-3xl text-foreground/60 hover:text-foreground/80 transition-colors duration-200">
                    {logo.node}
                  </div>
                ) : logo.src ? (
                  <img
                    src={logo.src}
                    alt={logo.alt || ''}
                    className="h-full w-auto object-contain"
                    loading="lazy"
                    decoding="async"
                  />
                ) : null}
              </a>
            ) : (
              <>
                {logo.node ? (
                  <div className="text-3xl text-foreground/60">
                    {logo.node}
                  </div>
                ) : logo.src ? (
                  <img
                    src={logo.src}
                    alt={logo.alt || ''}
                    className="h-full w-auto object-contain"
                    loading="lazy"
                    decoding="async"
                  />
                ) : null}
              </>
            )}
          </div>
        ))}
      </div>
      
      {fadeOut && (
        <>
          <div
            className="absolute top-0 left-0 h-full w-24 pointer-events-none"
            style={{
              background: `linear-gradient(to right, ${fadeOutColor}, transparent)`,
            }}
          />
          <div
            className="absolute top-0 right-0 h-full w-24 pointer-events-none"
            style={{
              background: `linear-gradient(to left, ${fadeOutColor}, transparent)`,
            }}
          />
        </>
      )}
      

    </div>
  );
}

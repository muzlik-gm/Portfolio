"use client";

import { motion } from "framer-motion";
import { useEffect, useState, useRef } from "react";

export function CinematicOverlay() {
  const [scrollY, setScrollY] = useState(0);
  const animationFrameRef = useRef<number | undefined>(undefined);

  useEffect(() => {
    const handleScroll = () => {
      // Throttle scroll updates for better performance
      if (animationFrameRef.current) {
        cancelAnimationFrame(animationFrameRef.current);
      }

      animationFrameRef.current = requestAnimationFrame(() => {
        setScrollY(window.scrollY);
      });
    };

    window.addEventListener("scroll", handleScroll, { passive: true });
    return () => {
      window.removeEventListener("scroll", handleScroll);
      if (animationFrameRef.current) {
        cancelAnimationFrame(animationFrameRef.current);
      }
    };
  }, []);

  return (
    <div className="fixed inset-0 pointer-events-none z-30 overflow-hidden">
      {/* Removed film grain effect for performance - it was causing layout thrashing */}

      {/* Cinematic vignette */}
      <div className="absolute inset-0 bg-gradient-radial from-transparent via-transparent to-background/10" />

      {/* Reduced light rays from 2 to 1 for better performance */}
      <motion.div
        className="absolute top-0 left-1/4 w-px h-full bg-gradient-to-b from-transparent via-primary/5 to-transparent"
        animate={{
          opacity: [0.3, 0.6, 0.3],
          scaleY: [1, 1.1, 1], // Reduced scale for performance
        }}
        transition={{
          duration: 12, // Increased duration to reduce animation frequency
          repeat: Infinity,
          ease: "easeInOut",
        }}
        style={{
          transform: `translateY(${scrollY * 0.1}px)`,
        }}
      />

      {/* Floating light particles - reduced from 3 to 2 */}
      {Array.from({ length: 2 }).map((_, i) => (
        <motion.div
          key={i}
          className="absolute w-1 h-1 bg-primary/20 rounded-full"
          style={{
            left: `${20 + i * 40}%`, // Spread particles further apart
            top: `${10 + i * 25}%`,
          }}
          animate={{
            y: [0, -80, 0], // Reduced movement range
            opacity: [0, 0.6, 0],
            scale: [1, 1.3, 1], // Reduced scale change
          }}
          transition={{
            duration: 20 + i * 5, // Increased duration for less frequent updates
            repeat: Infinity,
            delay: i * 4,
            ease: "easeInOut",
          }}
        />
      ))}
    </div>
  );
}
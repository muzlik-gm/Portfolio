"use client";

import { motion } from "framer-motion";
import { useEffect, useState, useRef } from "react";

export function MorphingShapes() {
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
    <div className="fixed inset-0 pointer-events-none overflow-hidden z-0">
      {/* Primary Morphing Shape - Optimized for performance */}
      <motion.div
        className="absolute top-1/4 right-1/4 w-64 h-64 opacity-20"
        animate={{
          borderRadius: [
            "60% 40% 30% 70%",
            "30% 60% 70% 40%",
            "50% 60% 30% 60%",
            "60% 40% 30% 70%"
          ],
          rotate: [0, 180, 360], // Reduced keyframes from 5 to 3
        }}
        transition={{
          duration: 30, // Increased duration for less frequent updates
          repeat: Infinity,
          ease: "linear",
        }}
        style={{
          background: "linear-gradient(45deg, var(--color-primary), var(--color-accent))",
          transform: `translateY(${scrollY * 0.05}px)`, // Reduced parallax effect
        }}
      />

      {/* Secondary Shape - Optimized */}
      <motion.div
        className="absolute bottom-1/4 left-1/4 w-48 h-48 opacity-15"
        animate={{
          borderRadius: [
            "40% 60% 60% 40%",
            "50% 50% 50% 50%",
            "40% 60% 60% 40%"
          ], // Reduced keyframes
          scale: [1, 1.1, 1], // Reduced scale range
        }}
        transition={{
          duration: 25, // Increased duration
          repeat: Infinity,
          ease: "easeInOut",
        }}
        style={{
          background: "linear-gradient(135deg, var(--color-secondary), var(--color-ash-gray))",
          transform: `translateY(${scrollY * -0.03}px)`, // Reduced parallax
        }}
      />

      {/* Tertiary Shape - Optimized and simplified */}
      <motion.div
        className="absolute top-1/2 left-1/2 w-32 h-32 opacity-10"
        animate={{
          borderRadius: [
            "30% 70% 70% 30%",
            "50% 50% 50% 50%",
            "30% 70% 70% 30%"
          ], // Reduced keyframes and complexity
          x: [-25, 25, -25], // Reduced movement range
          y: [-15, 15, -15],
        }}
        transition={{
          duration: 20, // Increased duration
          repeat: Infinity,
          ease: "easeInOut",
        }}
        style={{
          background: "radial-gradient(circle, var(--color-accent), transparent)",
          transform: `translate(-50%, -50%) translateY(${scrollY * 0.04}px)`, // Reduced parallax
        }}
      />

      {/* Floating Orbs - Reduced from 8 to 5 for performance */}
      {Array.from({ length: 5 }).map((_, i) => (
        <motion.div
          key={i}
          className="absolute w-4 h-4 rounded-full opacity-25" // Reduced opacity
          style={{
            background: i % 2 === 0 ? "var(--color-primary)" : "var(--color-accent)",
            left: `${10 + i * 18}%`, // Spread further apart
            top: `${25 + (i % 3) * 25}%`,
          }}
          animate={{
            y: [0, -20, 0], // Reduced movement range
            x: [0, Math.sin(i) * 10, 0], // Reduced horizontal movement
            scale: [1, 1.3, 1], // Reduced scale change
            opacity: [0.25, 0.6, 0.25], // Reduced opacity range
          }}
          transition={{
            duration: 6 + i * 0.8, // Increased duration for less frequent updates
            repeat: Infinity,
            delay: i * 0.5, // Increased delay spacing
            ease: "easeInOut",
          }}
        />
      ))}
    </div>
  );
}
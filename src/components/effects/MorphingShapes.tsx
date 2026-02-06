"use client";

import { motion } from "framer-motion";
import { useReducedMotion } from "@/hooks/useReducedMotion";

export function MorphingShapes() {
  const prefersReducedMotion = useReducedMotion();
  
  // Disable morphing shapes if user prefers reduced motion
  if (prefersReducedMotion) return null;

  return (
    <div className="fixed inset-0 pointer-events-none overflow-hidden z-0">
      {/* Simplified static shapes - no animations for better performance */}
      <div
        className="absolute top-1/4 right-1/4 w-64 h-64 opacity-10"
        style={{
          background: "linear-gradient(45deg, var(--color-primary), var(--color-accent))",
          borderRadius: "60% 40% 30% 70%",
        }}
      />

      <div
        className="absolute bottom-1/4 left-1/4 w-48 h-48 opacity-8"
        style={{
          background: "linear-gradient(135deg, var(--color-secondary), var(--color-ash-gray))",
          borderRadius: "40% 60% 60% 40%",
        }}
      />

      {/* Minimal floating orbs - reduced from 5 to 2 */}
      {Array.from({ length: 2 }).map((_, i) => (
        <motion.div
          key={i}
          className="absolute w-3 h-3 rounded-full opacity-15"
          style={{
            background: i % 2 === 0 ? "var(--color-primary)" : "var(--color-accent)",
            left: `${20 + i * 40}%`,
            top: `${30 + i * 30}%`,
          }}
          animate={{
            y: [0, -15, 0],
            opacity: [0.15, 0.3, 0.15],
          }}
          transition={{
            duration: 8 + i * 2,
            repeat: Infinity,
            delay: i * 1,
            ease: "easeInOut",
          }}
        />
      ))}
    </div>
  );
}
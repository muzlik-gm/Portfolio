"use client";

import { motion } from "framer-motion";
import { ReactNode, useRef, useEffect } from "react";
import { motionVariants } from "@/lib/theme";
import { useReducedMotion } from "@/hooks/useReducedMotion";
// @ts-ignore - Anime.js has complex module structure
import { animate } from 'animejs';

interface CardProps {
  children: ReactNode;
  className?: string;
  hover?: boolean;
  glow?: boolean;
}

export function Card({ children, className = "", hover = true, glow = false }: CardProps) {
  const prefersReducedMotion = useReducedMotion();
  const cardRef = useRef<HTMLDivElement>(null);
  const baseClasses = "bg-surface/50 backdrop-blur-sm border-2 border-accent/30 rounded-2xl overflow-hidden";
  const glowClasses = glow ? "shadow-medium hover:shadow-strong" : "shadow-soft";
  const classes = `${baseClasses} ${glowClasses} ${className}`;

  // Simplified card animations - no magnetic effects
  useEffect(() => {
    if (prefersReducedMotion || !hover) return;

    const element = cardRef.current;
    if (!element) return;

    let initialShadow = element.style.boxShadow || '';

    const handleMouseEnter = () => {
      // Simple hover animation without magnetic effect
      animate(element, {
        scale: 1.02,
        boxShadow: [
          initialShadow,
          '0 20px 40px rgba(221, 215, 141, 0.15), 0 10px 20px rgba(0, 0, 0, 0.1)'
        ],
        duration: 400,
        easing: 'cubicBezier(0.25, 0.46, 0.45, 0.94)'
      });
    };

    const handleMouseLeave = () => {
      // Reset to original state
      animate(element, {
        scale: 1,
        boxShadow: initialShadow,
        duration: 600,
        easing: 'spring(1, 80, 10, 0)'
      });
    };

    element.addEventListener('mouseenter', handleMouseEnter);
    element.addEventListener('mouseleave', handleMouseLeave);

    return () => {
      element.removeEventListener('mouseenter', handleMouseEnter);
      element.removeEventListener('mouseleave', handleMouseLeave);
    };
  }, [prefersReducedMotion, hover]);

  return (
    <motion.div
      ref={cardRef}
      className={classes}
      variants={hover && !prefersReducedMotion ? motionVariants.gentleLift : undefined}
      initial={hover && !prefersReducedMotion ? "rest" : undefined}
      whileHover={hover && !prefersReducedMotion ? "hover" : undefined}
      transition={{ duration: 0.3, ease: [0.25, 0.46, 0.45, 0.94] }}
      style={{ willChange: 'transform, box-shadow' }}
    >
      {children}
    </motion.div>
  );
}
"use client";

import { ReactNode } from "react";
import { useReducedMotion } from "@/hooks/useReducedMotion";

interface CardProps {
  children: ReactNode;
  className?: string;
  hover?: boolean;
  glow?: boolean;
}

export function Card({ children, className = "", hover = true, glow = false }: CardProps) {
  const prefersReducedMotion = useReducedMotion();
  const baseClasses = "bg-surface/50 backdrop-blur-sm border-2 border-accent/30 rounded-2xl overflow-hidden";
  const glowClasses = glow ? "shadow-medium" : "shadow-soft";
  
  // Simple CSS-only hover effect for better performance
  const hoverClasses = hover && !prefersReducedMotion 
    ? "transition-all duration-300 hover:shadow-strong hover:scale-[1.01]" 
    : "";
  
  const classes = `${baseClasses} ${glowClasses} ${hoverClasses} ${className}`;

  return (
    <div className={classes}>
      {children}
    </div>
  );
}
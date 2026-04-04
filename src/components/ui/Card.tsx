"use client";

import { ReactNode } from "react";
import { useReducedMotion } from "@/hooks/useReducedMotion";

interface CardProps {
  children: ReactNode;
  className?: string;
  hover?: boolean;
  glow?: boolean;
}

export function Card({ children, className = "", hover = true }: CardProps) {
  const prefersReducedMotion = useReducedMotion();
  const baseClasses = "bg-white border-[3px] border-[#60594d] rounded-2xl overflow-hidden shadow-pop";
  
  // Simple CSS-only hover effect for better performance
  const hoverClasses = hover && !prefersReducedMotion 
    ? "snappy-transition hover:shadow-pop-lg hover:-translate-y-1 hover:-translate-x-1"
    : "";
  
  const classes = `${baseClasses} ${hoverClasses} ${className}`;

  return (
    <div className={classes}>
      {children}
    </div>
  );
}
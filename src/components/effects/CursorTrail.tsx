"use client";

import { useReducedMotion } from "@/hooks/useReducedMotion";

export function CursorTrail() {
  const prefersReducedMotion = useReducedMotion();
  
  // Disable cursor trail completely for better performance
  return null;
}

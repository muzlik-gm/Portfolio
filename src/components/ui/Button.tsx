"use client";

import { motion } from "framer-motion";
import { ReactNode, useRef, useEffect } from "react";
import { theme, motionVariants } from "@/lib/theme";
import { useReducedMotion } from "@/hooks/useReducedMotion";
// @ts-ignore - Anime.js has complex module structure
import { animate } from "animejs";

interface ButtonProps {
  children: ReactNode;
  variant?: "primary" | "secondary" | "ghost";
  size?: "sm" | "md" | "lg";
  onClick?: (e?: React.MouseEvent<HTMLButtonElement>) => void;
  href?: string;
  className?: string;
  disabled?: boolean;
}

export function Button({
  children,
  variant = "primary",
  size = "md",
  onClick,
  href,
  className = "",
  disabled = false
}: ButtonProps) {
  const prefersReducedMotion = useReducedMotion();
  const buttonRef = useRef<HTMLButtonElement>(null);
  const linkRef = useRef<HTMLAnchorElement>(null);

  const baseClasses = "inline-flex items-center justify-center font-medium transition-all duration-300 focus:outline-none focus:ring-2 focus:ring-accent focus:ring-offset-2 disabled:opacity-50 disabled:cursor-not-allowed";
  
  const variantClasses = {
    primary: "bg-[#8b635c] text-[#fafaf9] font-semibold hover:bg-[#8b635c]/80 shadow-md hover:shadow-lg border-[3px] border-[#8b635c]",
    secondary: "bg-background border-[3px] border-[#8b635c] text-foreground hover:bg-[#8b635c]/10 font-medium shadow-sm hover:shadow-md",
    ghost: "text-foreground hover:text-[#8b635c] hover:bg-surface/50 border-2 border-[#8b635c]/40 hover:border-[#8b635c]/70"
  };
  
  const sizeClasses = {
    sm: "px-4 py-2 text-sm rounded-lg",
    md: "px-6 py-3 text-base rounded-xl", 
    lg: "px-8 py-4 text-lg rounded-2xl"
  };
  
  const classes = `${baseClasses} ${variantClasses[variant]} ${sizeClasses[size]} ${className}`;

  const MotionComponent = motion.button;

  // Removed anime.js animations for better performance - using CSS transitions instead
  
  if (href) {
    return (
      <motion.a
        ref={linkRef}
        href={href}
        className={`${classes} relative overflow-hidden`}
        variants={motionVariants.gentleLift}
        initial="rest"
        whileHover={prefersReducedMotion ? undefined : "hover"}
        whileTap={prefersReducedMotion ? undefined : { scale: 0.98 }}
        transition={{ duration: 0.3, ease: [0.25, 0.46, 0.45, 0.94] as any }}
        target={href.startsWith("http") ? "_blank" : undefined}
        rel={href.startsWith("http") ? "noopener noreferrer" : undefined}
      >
        {/* Light sweep effect */}
        <motion.div
          className="absolute inset-0 bg-gradient-to-r from-transparent via-white/20 to-transparent -skew-x-12"
          initial={{ x: "-100%" }}
          whileHover={{ x: "100%" }}
          transition={{ duration: 0.6, ease: "easeOut" }}
        />
        <span className="relative z-10">{children}</span>
      </motion.a>
    );
  }
  
  return (
    <MotionComponent
      ref={buttonRef}
      className={`${classes} relative overflow-hidden`}
      onClick={onClick}
      disabled={disabled}
      variants={motionVariants.gentleLift}
      initial="rest"
      whileHover={disabled || prefersReducedMotion ? "rest" : "hover"}
      whileTap={disabled || prefersReducedMotion ? "rest" : { scale: 0.98 }}
      transition={{ duration: 0.3, ease: [0.25, 0.46, 0.45, 0.94] as any }}
    >
      {/* Light sweep effect */}
      <motion.div
        className="absolute inset-0 bg-gradient-to-r from-transparent via-white/20 to-transparent -skew-x-12"
        initial={{ x: "-100%" }}
        whileHover={disabled ? { x: "-100%" } : { x: "100%" }}
        transition={{ duration: 0.6, ease: "easeOut" }}
      />
      <span className="relative z-10">{children}</span>
    </MotionComponent>
  );
}
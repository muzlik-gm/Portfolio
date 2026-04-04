"use client";

import { motion } from "framer-motion";
import { ReactNode, useRef } from "react";
import { motionVariants } from "@/lib/theme";
import { useReducedMotion } from "@/hooks/useReducedMotion";

interface ButtonProps {
  children: ReactNode;
  variant?: "primary" | "secondary" | "ghost";
  size?: "sm" | "md" | "lg";
  onClick?: (e: React.MouseEvent<HTMLButtonElement>) => void;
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
    primary: "bg-[#8b635c] text-[#fafaf9] font-semibold border-[3px] border-[#60594d] shadow-pop hover:shadow-pop-lg hover:-translate-y-1 hover:-translate-x-1 active:translate-y-0 active:translate-x-0 transition-all duration-150",
    secondary: "bg-background border-[3px] border-[#60594d] text-foreground font-medium shadow-pop hover:shadow-pop-lg hover:-translate-y-1 hover:-translate-x-1 active:translate-y-0 active:translate-x-0 transition-all duration-150",
    ghost: "text-foreground hover:text-[#8b635c] border-[3px] border-[#60594d]/40 hover:border-[#60594d] hover:bg-surface/50 transition-all duration-150"
  };
  
  const sizeClasses = {
    sm: "px-4 py-2 text-sm rounded-lg",
    md: "px-6 py-3 text-base rounded-xl", 
    lg: "px-8 py-4 text-lg rounded-2xl"
  };
  
  const classes = `${baseClasses} ${variantClasses[variant]} ${sizeClasses[size]} ${className}`;

  const MotionComponent = motion.button;

  if (href) {
    return (
      <motion.a
        ref={linkRef}
        href={href}
        className={`${classes} relative overflow-hidden`}
        variants={motionVariants.gentleLift}
        initial="rest"
        whileHover={prefersReducedMotion ? "rest" : "hover"}
        whileTap={prefersReducedMotion ? "rest" : { scale: 0.98 }}
        transition={{ duration: 0.3, ease: [0.25, 0.46, 0.45, 0.94] } as Record<string, number | string | number[]>}
        target={href.startsWith("http") ? "_blank" : undefined}
        rel={href.startsWith("http") ? "noopener noreferrer" : undefined}
      >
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
      transition={{ duration: 0.3, ease: [0.25, 0.46, 0.45, 0.94] } as Record<string, number | string | number[]>}
    >
      <span className="relative z-10">{children}</span>
    </MotionComponent>
  );
}
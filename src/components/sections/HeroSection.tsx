"use client";

import { motion } from "framer-motion";
import { Section, Typography, Button } from "@/components/ui";
import { BreathingGlow } from "@/components/effects";
import { useReducedMotion } from "@/hooks/useReducedMotion";
import { useTypingEffect } from "@/hooks/useTypingEffect";
import { Atom, FileCode2, Server } from "lucide-react";

export function HeroSection() {
  const prefersReducedMotion = useReducedMotion();
  const name = "Hamza";
  const tagline = "Providing Best Experience";
  const subtitle = "Web & Game Developer from Pakistan";
  const description = "At the Age of 17, I'm passionate towards Developement. I like Programming alot, and like to explore new things.";

  const { displayText: typedDescription, isComplete: typingComplete } = useTypingEffect(description, 50);

  return (
    <Section
      id="home"
      className="hero-section hero-grid relative overflow-hidden flex items-center justify-center pt-20 md:pt-24"
      fullHeight={true}
    >
      {/* Simplified Background - Better performance */}
      <div 
        className="absolute inset-0 bg-surface/20"
        style={{ zIndex: 1 }}
      />

      {/* Subtle overlays */}
      <div className="absolute inset-0 z-[2] pointer-events-none">
        <div className="absolute top-0 left-0 right-0 h-32 bg-background/50" />
        <div className="absolute bottom-0 left-0 right-0 h-40 bg-background/50" />
      </div>

      {/* Simplified UI Elements - No heavy animations */}
      <div className="absolute inset-0 z-[2] pointer-events-none overflow-hidden">
        
        {/* Code Window - Static */}
        <div className="hidden md:block absolute top-20 right-4 md:right-8 lg:right-16 bg-background/80 backdrop-blur-md border border-accent/20 rounded-lg p-3 shadow-2xl w-48 md:w-56 opacity-80">
          <div className="flex items-center gap-2 mb-3">
            <div className="flex gap-1.5">
              <div className="w-3 h-3 rounded-full bg-red-500/60" />
              <div className="w-3 h-3 rounded-full bg-yellow-500/60" />
              <div className="w-3 h-3 rounded-full bg-green-500/60" />
            </div>
            <span className="text-xs text-foreground/50 font-mono">app.tsx</span>
          </div>
          <div className="font-mono text-xs space-y-1">
            <div className="text-purple-400">const <span className="text-blue-400">buildProject</span> = () =&gt; {'{'}</div>
            <div className="text-foreground/60 pl-4">console.log(<span className="text-green-400">&apos;Building...&apos;</span>);</div>
            <div className="text-foreground/60 pl-4">deploy();</div>
            <div className="text-purple-400">{'}'}</div>
          </div>
        </div>

        {/* Terminal - Static */}
        <div className="hidden lg:block absolute bottom-4 right-[25%] md:right-[28%] lg:right-[30%] bg-black/70 backdrop-blur-md border border-green-500/30 rounded-lg p-3 shadow-2xl w-48 opacity-80">
          <div className="flex items-center gap-2 mb-2">
            <div className="w-2 h-2 rounded-full bg-green-500" />
            <span className="text-xs text-green-400 font-mono">terminal</span>
          </div>
          <div className="font-mono text-xs space-y-1">
            <div className="text-green-400">$ npm run build</div>
            <div className="text-green-300/60">✓ Compiled successfully</div>
            <div className="text-green-300/60">✓ 127 modules transformed</div>
            <div className="text-green-400">$ _</div>
          </div>
        </div>

        {/* Stats Panel - Static */}
        <div className="hidden sm:block absolute top-1/3 left-4 md:left-8 lg:left-12 bg-background/70 backdrop-blur-md border border-primary/20 rounded-lg p-2.5 shadow-2xl opacity-80">
          <div className="text-[10px] font-semibold text-foreground/70 mb-1.5">System Status</div>
          <div className="space-y-1.5">
            <div className="flex items-center gap-2">
              <span className="text-[10px] text-foreground/50 w-16">Perf</span>
              <div className="flex items-center gap-1">
                <div className="w-10 h-1 bg-foreground/10 rounded-full overflow-hidden">
                  <div className="h-full bg-green-500 w-[95%]" />
                </div>
                <span className="text-[10px] text-green-500 font-mono">95%</span>
              </div>
            </div>
            <div className="flex items-center gap-2">
              <span className="text-[10px] text-foreground/50 w-16">Uptime</span>
              <span className="text-[10px] text-accent font-mono">24/7</span>
            </div>
          </div>
        </div>

        {/* Tech Icons - Static */}
        <div className="hidden md:block absolute top-[35%] right-[28%] bg-accent/20 backdrop-blur-sm border border-accent/40 rounded-lg p-2 opacity-70">
          <FileCode2 className="w-5 h-5 text-accent" />
        </div>

        <div className="hidden md:block absolute bottom-[35%] right-[20%] bg-primary/20 backdrop-blur-sm border border-primary/40 rounded-lg p-2 opacity-70">
          <Server className="w-5 h-5 text-primary" />
        </div>

      </div>

      {/* Main Content */}
      <div className="absolute top-20 md:top-24 left-6 md:left-12 z-10 max-w-md space-y-4" style={{ pointerEvents: 'auto' }}>
        {/* Name */}
        <BreathingGlow intensity="low" className="inline-block">
          <Typography variant="hero" className="font-bold text-foreground text-left">
            {name}
          </Typography>
        </BreathingGlow>

        {/* Tagline */}
        <Typography variant="heading" className="text-foreground font-medium text-left">
          {tagline}
        </Typography>

        {/* Subtitle */}
        <motion.div
          initial={prefersReducedMotion ? { opacity: 1 } : { opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.3, duration: 0.6 }}
        >
          <Typography variant="subheading" className="text-foreground/70 font-normal text-left">
            {subtitle}
          </Typography>
        </motion.div>

        {/* Description */}
        <motion.div
          initial={prefersReducedMotion ? { opacity: 1 } : { opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.5, duration: 0.6 }}
        >
          <Typography variant="body" className="text-foreground/80 leading-relaxed text-left">
            {typedDescription}
            {!typingComplete && (
              <motion.span
                className="inline-block w-0.5 h-5 bg-accent ml-1"
                animate={{ opacity: [1, 0] }}
                transition={{ duration: 0.8, repeat: Infinity }}
              />
            )}
          </Typography>
        </motion.div>
      </div>

      {/* CTA Buttons */}
      <div className="absolute bottom-16 right-6 md:right-12 z-10" style={{ pointerEvents: 'auto' }}>
        <motion.div
          initial={prefersReducedMotion ? { opacity: 1 } : { opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.7, duration: 0.6 }}
          className="flex flex-col sm:flex-row gap-4"
        >
          <Button 
            href="#projects" 
            size="lg" 
            className="min-w-[160px] group"
          >
            View My Work
            <span className="ml-2 group-hover:translate-x-1 transition-transform duration-300">→</span>
          </Button>
          <Button 
            href="#contact" 
            variant="secondary" 
            size="lg" 
            className="min-w-[160px]"
          >
            Let&apos;s Connect
          </Button>
        </motion.div>
      </div>

      {/* Scroll Indicator */}
      <motion.div
        className="absolute bottom-16 left-1/2 transform -translate-x-1/2 z-20"
        initial={prefersReducedMotion ? { opacity: 1 } : { opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 1, duration: 0.6 }}
      >
        <div className="w-6 h-10 border-2 border-accent/30 rounded-full flex justify-center bg-background/20 backdrop-blur-sm">
          <motion.div
            className="w-1 h-3 bg-accent rounded-full mt-2"
            animate={prefersReducedMotion ? undefined : { y: [0, 12, 0] }}
            transition={{ duration: 2, repeat: Infinity, ease: "easeInOut" }}
          />
        </div>
        <div className="text-xs text-foreground/50 mt-2 text-center font-medium bg-background/30 backdrop-blur-sm rounded px-2 py-1">
          Scroll to explore
        </div>
      </motion.div>

      {/* Decorative Elements - Static */}
      <div className="hidden sm:block absolute top-1/4 left-10 opacity-20">
        <Atom className="w-6 h-6 text-accent" />
      </div>
      <div className="hidden sm:block absolute top-1/3 right-16 opacity-25">
        <FileCode2 className="w-4 h-4 text-primary" />
      </div>
      <div className="hidden sm:block absolute bottom-1/4 left-1/4 opacity-20">
        <Server className="w-5 h-5 text-secondary" />
      </div>
    </Section>
  );
}

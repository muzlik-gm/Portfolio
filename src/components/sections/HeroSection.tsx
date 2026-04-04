"use client";

import { motion } from "framer-motion";
import { Section, Typography, Button } from "@/components/ui";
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
      {/* Toon Background */}
      <div 
        className="absolute inset-0 bg-surface/10 halftone-pattern-subtle opacity-50"
        style={{ zIndex: 1 }}
      />

      {/* Subtle overlays */}
      <div className="absolute inset-0 z-[2] pointer-events-none">
        <div className="absolute top-0 left-0 right-0 h-32 bg-gradient-to-b from-background to-transparent" />
        <div className="absolute bottom-0 left-0 right-0 h-40 bg-gradient-to-t from-background to-transparent" />
      </div>

      {/* Toon UI Elements */}
      <div className="absolute inset-0 z-[2] pointer-events-none overflow-hidden">
        
        {/* Code Window - Toon Style */}
        <div className="hidden md:block absolute top-20 right-4 md:right-8 lg:right-16 bg-white border-[3px] border-[#60594d] rounded-xl p-3 shadow-pop w-48 md:w-56">
          <div className="flex items-center gap-2 mb-3 border-b-2 border-[#60594d]/20 pb-2">
            <div className="flex gap-1.5">
              <div className="w-3 h-3 rounded-full bg-[#8b635c] border border-[#60594d]" />
              <div className="w-3 h-3 rounded-full bg-[#dcbf85] border border-[#60594d]" />
              <div className="w-3 h-3 rounded-full bg-[#93a29b] border border-[#60594d]" />
            </div>
            <span className="text-[10px] text-[#60594d] font-bold uppercase tracking-wider">app.tsx</span>
          </div>
          <div className="font-mono text-xs space-y-1">
            <div className="text-[#8b635c] font-bold">const <span className="text-blue-600">buildProject</span> = () =&gt; {'{'}</div>
            <div className="text-foreground/60 pl-4">console.log(<span className="text-green-600">&apos;Building...&apos;</span>);</div>
            <div className="text-foreground/60 pl-4">deploy();</div>
            <div className="text-[#8b635c] font-bold">{'}'}</div>
          </div>
        </div>

        {/* Terminal - Toon Style */}
        <div className="hidden lg:block absolute bottom-12 right-[25%] md:right-[28%] lg:right-[30%] bg-[#60594d] border-[3px] border-white rounded-xl p-3 shadow-pop w-48">
          <div className="flex items-center gap-2 mb-2">
            <div className="w-2 h-2 rounded-full bg-[#ddd78d]" />
            <span className="text-[10px] text-white font-bold uppercase">terminal</span>
          </div>
          <div className="font-mono text-[10px] space-y-1 text-[#ddd78d]">
            <div className="">$ npm run build</div>
            <div className="opacity-70">✓ Compiled successfully</div>
            <div className="opacity-70">✓ 127 modules transformed</div>
            <div className="">$ _</div>
          </div>
        </div>

        {/* Stats Panel - Toon Style */}
        <div className="hidden sm:block absolute top-1/3 left-4 md:left-8 lg:left-12 bg-[#dcbf85] border-[3px] border-[#60594d] rounded-xl p-3 shadow-pop">
          <div className="text-[10px] font-black text-[#60594d] uppercase mb-2">System Status</div>
          <div className="space-y-2">
            <div className="flex items-center gap-2">
              <span className="text-[10px] font-bold text-[#60594d]/70 w-12 uppercase">Perf</span>
              <div className="flex items-center gap-1">
                <div className="w-12 h-2 bg-white border border-[#60594d] rounded-full overflow-hidden">
                  <div className="h-full bg-[#8b635c] w-[95%]" />
                </div>
                <span className="text-[10px] font-black text-[#60594d]">95%</span>
              </div>
            </div>
            <div className="flex items-center gap-2">
              <span className="text-[10px] font-bold text-[#60594d]/70 w-12 uppercase">Uptime</span>
              <span className="text-[10px] font-black text-[#8b635c]">24/7</span>
            </div>
          </div>
        </div>

        {/* Tech Icons - Toon Style */}
        <div className="hidden md:block absolute top-[35%] right-[28%] bg-white border-[3px] border-[#60594d] rounded-xl p-2 shadow-pop">
          <FileCode2 className="w-5 h-5 text-[#8b635c]" />
        </div>

        <div className="hidden md:block absolute bottom-[35%] right-[20%] bg-white border-[3px] border-[#60594d] rounded-xl p-2 shadow-pop">
          <Server className="w-5 h-5 text-[#93a29b]" />
        </div>

      </div>

      {/* Main Content */}
      <div className="absolute top-20 md:top-24 left-6 md:left-12 z-10 max-w-md space-y-4" style={{ pointerEvents: 'auto' }}>
        {/* Name */}
        <motion.div
          initial={{ rotate: -2 }}
          animate={{ rotate: 2 }}
          transition={{ duration: 2, repeat: Infinity, repeatType: "reverse" }}
        >
          <Typography variant="hero" className="text-[#8b635c] text-left !leading-none">
            {name}
          </Typography>
        </motion.div>

        {/* Tagline */}
        <Typography variant="pop" className="text-[#60594d] text-left !text-3xl">
          {tagline}
        </Typography>

        {/* Subtitle */}
        <motion.div
          initial={prefersReducedMotion ? { opacity: 1 } : { opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.3, duration: 0.6 }}
        >
          <Typography variant="subheading" className="text-[#60594d]/80 font-bold uppercase tracking-wide text-left">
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

      {/* Decorative Elements - Toon Style */}
      <div className="hidden sm:block absolute top-1/4 left-10">
        <Atom className="w-8 h-8 text-[#8b635c] opacity-40" />
      </div>
      <div className="hidden sm:block absolute top-1/3 right-16">
        <FileCode2 className="w-6 h-6 text-[#dcbf85] opacity-40" />
      </div>
      <div className="hidden sm:block absolute bottom-1/4 left-1/4">
        <Server className="w-10 h-10 text-[#93a29b] opacity-40" />
      </div>
    </Section>
  );
}

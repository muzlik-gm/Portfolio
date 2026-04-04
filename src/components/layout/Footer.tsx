"use client";

import { motion } from "framer-motion";
import { Typography } from "@/components/ui";
import { APP_CONFIG } from "@/lib/constants";
import { scrollReveal } from "@/lib/animations";

export function Footer() {
  const currentYear = new Date().getFullYear();

  return (
    <motion.footer
      className="relative bg-[#60594d] border-t-[4px] border-[#dcbf85] py-12 text-white overflow-hidden"
      variants={scrollReveal}
      initial="hidden"
      whileInView="visible"
      viewport={{ once: true }}
    >
      <div className="absolute inset-0 halftone-pattern-subtle opacity-10 pointer-events-none" />
      <div className="container mx-auto px-6">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8 items-center">
          {/* Brand */}
          <div className="text-center md:text-left relative z-10">
            <Typography variant="subheading" className="text-[#ddd78d] font-black uppercase mb-2">
              Hamza
            </Typography>
            <Typography variant="body" className="text-white/60 text-sm uppercase tracking-widest font-bold">
              Web & Game Developer
            </Typography>
          </div>

          {/* Quick Links */}
          <div className="text-center relative z-10">
            <div className="flex justify-center gap-6">
              {[
                { label: "About", href: "#about" },
                { label: "Projects", href: "#projects" },
                { label: "Contact", href: "#contact" },
              ].map((link) => (
                <motion.a
                  key={link.label}
                  href={link.href}
                  className="text-white/70 hover:text-[#ddd78d] transition-colors text-xs font-black uppercase tracking-tighter"
                  whileHover={{ y: -2 }}
                  transition={{ duration: 0.2 }}
                >
                  {link.label}
                </motion.a>
              ))}
            </div>
          </div>

          {/* Copyright */}
          <div className="text-center md:text-right">
            <Typography variant="body" className="text-foreground/50 text-sm">
              © {currentYear} {APP_CONFIG.author}
            </Typography>
            <Typography variant="body" className="text-foreground/40 text-xs mt-1">
              Built with Next.js & Framer Motion
            </Typography>
          </div>
        </div>

        {/* Bottom Section */}
        <div className="mt-8 pt-8 border-t-2 border-accent/30 text-center">
          <Typography variant="body" className="text-foreground/50 text-sm">
            Designed and developed with passion in Pakistan
          </Typography>
        </div>
      </div>
    </motion.footer>
  );
}
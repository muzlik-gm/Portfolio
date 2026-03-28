"use client";

import { motion, AnimatePresence } from "framer-motion";
import { Typography, Icon } from "@/components/ui";
import { APP_CONFIG } from "@/lib/constants";
import { scrollReveal } from "@/lib/animations";
import { useState, useEffect } from "react";

export function Footer() {
  const currentYear = new Date().getFullYear();
  const [showBackToTop, setShowBackToTop] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setShowBackToTop(window.scrollY > 500);
    };
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  return (
    <>
      <AnimatePresence>
        {showBackToTop && (
          <motion.button
            initial={{ opacity: 0, scale: 0.8 }}
            animate={{ opacity: 1, scale: 1 }}
            exit={{ opacity: 0, scale: 0.8 }}
            onClick={scrollToTop}
            className="fixed bottom-24 right-6 z-40 w-12 h-12 rounded-full bg-[#8b635c] text-[#fafaf9] shadow-strong flex items-center justify-center hover:bg-[#8b635c]/90 transition-colors focus:outline-none focus:ring-2 focus:ring-[#8b635c] focus:ring-offset-2 md:bottom-8"
            aria-label="Back to top"
          >
            <Icon name="arrow-up" size="md" />
          </motion.button>
        )}
      </AnimatePresence>

      <motion.footer
        className="relative bg-surface/20 border-t-2 border-accent/30 py-12"
      variants={scrollReveal}
      initial="hidden"
      whileInView="visible"
      viewport={{ once: true }}
    >
      <div className="container mx-auto px-6">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8 items-center">
          {/* Brand */}
          <div className="text-center md:text-left">
            <Typography variant="subheading" className="text-accent mb-2">
              Hamza
            </Typography>
            <Typography variant="body" className="text-foreground/60 text-sm">
              Web & Game Developer
            </Typography>
          </div>

          {/* Quick Links */}
          <div className="text-center">
            <div className="flex justify-center gap-6">
              {[
                { label: "About", href: "/about" },
                { label: "Projects", href: "/projects" },
                { label: "Contact", href: "/contact" },
              ].map((link) => (
                <motion.a
                  key={link.label}
                  href={link.href}
                  className="text-foreground/60 hover:text-accent transition-colors text-sm"
                  whileHover={{ y: -2 }}
                  transition={{ duration: 0.2 }}
                >
                  {link.label}
                </motion.a>
              ))}
            </div>
          </div>

          {/* Social Links & Copyright */}
          <div className="text-center md:text-right space-y-4">
            <div className="flex justify-center md:justify-end gap-4">
              {Object.entries(APP_CONFIG.social).map(([platform, url]) => (
                <motion.a
                  key={platform}
                  href={url}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-foreground/50 hover:text-accent transition-colors"
                  whileHover={{ y: -2 }}
                  aria-label={`Visit my ${platform}`}
                >
                  <Icon name={platform} size="sm" />
                </motion.a>
              ))}
            </div>
            <div className="space-y-1">
              <Typography variant="body" className="text-foreground/50 text-sm">
                © {currentYear} {APP_CONFIG.author}
              </Typography>
              <Typography variant="body" className="text-foreground/40 text-xs">
                Built with Next.js & Framer Motion
              </Typography>
            </div>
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
    </>
  );
}
"use client";

import { useState, useEffect } from "react";
import { useRouter, usePathname } from "next/navigation";
import { motion, AnimatePresence } from "framer-motion";
import { Icon } from "@/components/ui";
import { scrollToElement } from "@/lib/utils";
import { useSmoothScroll } from "@/hooks/useSmoothScroll";
import { useReducedMotion } from "@/hooks/useReducedMotion";

interface NavigationProps {
  className?: string;
}

const navigationItems = [
  { id: "home", label: "Home", href: "/", icon: "home" },
  { id: "about", label: "About", href: "/about", icon: "about" },
  { id: "projects", label: "Projects", href: "/projects", icon: "projects" },
  { id: "blog", label: "Blog", href: "/blog", icon: "blog" },
  { id: "contact", label: "Contact", href: "/contact", icon: "contact" },
];

export function Navigation({ className = "" }: NavigationProps) {
  const pathname = usePathname();
  const [scrollActiveSection, setScrollActiveSection] = useState("home");
  const [isScrolled, setIsScrolled] = useState(false);
  const [isMobile, setIsMobile] = useState(false);
  const router = useRouter();
  const lenis = useSmoothScroll();
  const prefersReducedMotion = useReducedMotion();

  // Determine active section based on current path and scroll position
  const activeSection = pathname === "/"
    ? scrollActiveSection
    : (navigationItems.find(item => item.href === pathname)?.id || "home");

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 50);
      
      // Only update active section based on scroll on home page
      if (window.location.pathname === "/") {
        const sections = navigationItems.map(item => item.id);
        const currentSection = sections.find(section => {
          const element = document.getElementById(section);
          if (element) {
            const rect = element.getBoundingClientRect();
            // Using a slightly more generous buffer for active section detection
            return rect.top <= 150 && rect.bottom >= 150;
          }
          return false;
        });
        
        if (currentSection && currentSection !== scrollActiveSection) {
          setScrollActiveSection(currentSection);
        }
      }
    };

    const handleResize = () => {
      setIsMobile(window.innerWidth < 768);
    };

    window.addEventListener("scroll", handleScroll);
    window.addEventListener("resize", handleResize);
    handleResize(); // Initial check
    
    return () => {
      window.removeEventListener("scroll", handleScroll);
      window.removeEventListener("resize", handleResize);
    };
  }, [scrollActiveSection]);

  const handleNavClick = (item: typeof navigationItems[0]) => {
    if (pathname === "/" && item.href === "/") {
      setScrollActiveSection(item.id);
    }

    if (item.href) {
      // Use Next.js navigation instead of direct window.location
      const currentPath = window.location.pathname;
      if (currentPath !== item.href) {
        router.push(item.href);
      } else {
        if (lenis.current && !prefersReducedMotion) {
          lenis.current.scrollTo(`#${item.id}`, { offset: -80 });
        } else {
          scrollToElement(item.id, 80);
        }
      }
    } else {
      if (lenis.current && !prefersReducedMotion) {
        lenis.current.scrollTo(`#${item.id}`, { offset: -80 });
      } else {
        scrollToElement(item.id, 80);
      }
    }
  };

  if (isMobile) {
    return <MobileNavigation activeSection={activeSection} onNavClick={handleNavClick} />;
  }

  return (
    <motion.nav
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${className}`}
      initial={prefersReducedMotion ? { y: 0 } : { y: -100 }}
      animate={{ y: 0 }}
      transition={{ duration: 0.6, ease: [0.25, 0.46, 0.45, 0.94] }}
    >
      <div className="container mx-auto px-6">
        <motion.div
          className={`flex items-center justify-between py-3 transition-all duration-300 mt-4 px-6 rounded-2xl bg-background/70 backdrop-blur-md border-2 ${
            isScrolled
              ? "border-accent/30 shadow-soft"
              : "border-accent/15 shadow-none"
          }`}
        >
          {/* Logo - set in LCT Mogi to echo the hero headers */}
          <motion.button
            className="[font-family:'LCT_Mogi',serif] text-xl font-bold text-[#3d352c] tracking-wide"
            whileHover={prefersReducedMotion ? {} : { scale: 1.05 }}
            transition={{ duration: 0.2 }}
            onClick={() => handleNavClick(navigationItems[0])}
          >
            Hamza
          </motion.button>

          {/* Navigation Items */}
          <div className="flex items-center space-x-1">
            {navigationItems.map((item) => (
              <motion.button
                key={item.id}
                onClick={() => handleNavClick(item)}
                aria-current={activeSection === item.id ? "page" : undefined}
                className={`relative px-4 py-2 text-sm font-medium rounded-full transition-colors duration-300 ${
                  activeSection === item.id
                    ? "text-[#fafaf9]"
                    : "text-foreground/70 hover:text-foreground"
                }`}
                whileHover={prefersReducedMotion ? {} : { y: -2 }}
                whileTap={prefersReducedMotion ? {} : { y: 0 }}
              >
                {/* Active pill behind the label */}
                <AnimatePresence>
                  {activeSection === item.id && (
                    <motion.span
                      className="absolute inset-0 bg-accent rounded-full"
                      layoutId="activeIndicator"
                      initial={{ opacity: 0, scaleX: 0.6 }}
                      animate={{ opacity: 1, scaleX: 1 }}
                      exit={{ opacity: 0, scaleX: 0.6 }}
                      transition={{ duration: 0.3, ease: [0.25, 0.46, 0.45, 0.94] }}
                    />
                  )}
                </AnimatePresence>
                <span className="relative z-10">{item.label}</span>
              </motion.button>
            ))}
          </div>

          {/* Scroll Progress Indicator */}
          <ScrollProgress />
        </motion.div>
      </div>
    </motion.nav>
  );
}

function MobileNavigation({
  activeSection,
  onNavClick
}: {
  activeSection: string;
  onNavClick: (item: typeof navigationItems[0]) => void;
}) {
  const prefersReducedMotion = useReducedMotion();
  return (
    <motion.nav
      className="fixed bottom-6 left-6 right-6 z-50"
      initial={prefersReducedMotion ? { y: 0 } : { y: 100 }}
      animate={{ y: 0 }}
      transition={{ duration: 0.6, ease: [0.25, 0.46, 0.45, 0.94] }}
    >
      <div className="bg-background/90 backdrop-blur-md rounded-2xl border-2 border-accent/40 shadow-medium">
        <div className="flex items-center justify-around py-3">
          {navigationItems.map((item) => (
            <motion.button
              key={item.id}
              onClick={() => onNavClick(item)}
              aria-current={activeSection === item.id ? "page" : undefined}
              className={`relative flex flex-col items-center px-1 py-1 transition-colors duration-300 ${
                activeSection === item.id 
                  ? "text-[#8b635c]" 
                  : "text-foreground/70 hover:text-foreground"
              }`}
              whileTap={prefersReducedMotion ? {} : { scale: 0.9 }}
            >
              <div className={`mb-1 transition-transform duration-300 ${
                activeSection === item.id ? "scale-110" : "scale-100"
              }`}>
                <Icon name={item.icon} size="sm" />
              </div>
              <span className="text-[10px] font-medium leading-none">{item.label}</span>
            </motion.button>
          ))}
        </div>
      </div>
    </motion.nav>
  );
}

function ScrollProgress() {
  const [scrollProgress, setScrollProgress] = useState(0);

  useEffect(() => {
    const handleScroll = () => {
      const scrollTop = window.pageYOffset;
      const docHeight = document.documentElement.scrollHeight - window.innerHeight;
      const progress = Math.min(scrollTop / docHeight, 1);
      setScrollProgress(progress);
    };

    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  return (
    <div className="w-16 h-1 bg-surface rounded-full overflow-hidden">
      <motion.div
        className="h-full bg-accent rounded-full"
        style={{ scaleX: scrollProgress }}
        initial={{ scaleX: 0 }}
        transition={{ duration: 0.1 }}
      />
    </div>
  );
}
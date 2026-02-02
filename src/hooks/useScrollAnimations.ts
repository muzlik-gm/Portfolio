"use client";

import { useEffect, useRef, useCallback } from "react";
import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { animate, Timeline } from "animejs";

// Register ScrollTrigger plugin
if (typeof window !== "undefined") {
  gsap.registerPlugin(ScrollTrigger);
}

// Anime.js scroll progress tracking
const useScrollProgress = () => {
  const progress = useRef(0);
  const listeners = useRef<Set<() => void>>(new Set());

  const updateProgress = useCallback(() => {
    const scrollTop = window.pageYOffset || document.documentElement.scrollTop;
    const windowHeight = window.innerHeight;
    const documentHeight = document.documentElement.scrollHeight;

    progress.current = Math.min(scrollTop / (documentHeight - windowHeight), 1);

    listeners.current.forEach(callback => callback());
  }, []);

  const addListener = useCallback((callback: () => void) => {
    listeners.current.add(callback);
    return () => listeners.current.delete(callback);
  }, []);

  const getProgress = useCallback(() => progress.current, []);

  useEffect(() => {
    window.addEventListener('scroll', updateProgress, { passive: true });
    updateProgress(); // Initial call

    return () => window.removeEventListener('scroll', updateProgress);
  }, [updateProgress]);

  return { getProgress, addListener };
};

export function useScrollAnimations() {
  const initialized = useRef(false);
  const animeTimelines = useRef<Map<string, any>>(new Map());
  const scrollProgress = useScrollProgress();

  // Create scroll-responsive Anime.js timeline with scrub behavior
  const createScrubTimeline = useCallback((
    targets: string | HTMLElement | NodeListOf<Element>,
    keyframes: any[],
    options: {
      id?: string;
      scrub?: boolean;
      duration?: number;
      ease?: string;
    } = {}
  ) => {
    const { id, scrub = true, duration = 1000, ease = 'linear' } = options;

    const timeline = new Timeline({
      autoplay: false
    });

    keyframes.forEach((keyframe, index) => {
      timeline.add({
        targets,
        ...keyframe,
        duration: duration / keyframes.length,
        easing: ease
      }, `+=${index * (duration / keyframes.length)}`);
    });

    if (scrub) {
      const cleanup = scrollProgress.addListener(() => {
        const progress = scrollProgress.getProgress();
        timeline.seek(progress * duration);
      });

      return { timeline, cleanup };
    }

    if (id) animeTimelines.current.set(id, timeline);

    return { timeline };
  }, [scrollProgress]);

  // Background blur-out effect during section transitions
  const createBackgroundBlurEffect = useCallback((
    backgroundElements: string | HTMLElement | NodeListOf<Element>,
    options: {
      blurStart?: number;
      blurEnd?: number;
      opacityStart?: number;
      opacityEnd?: number;
    } = {}
  ) => {
    const { blurStart = 0, blurEnd = 10, opacityStart = 1, opacityEnd = 0.3 } = options;

    return createScrubTimeline(
      backgroundElements,
      [
        {
          filter: `blur(${blurStart}px)`,
          opacity: opacityStart
        },
        {
          filter: `blur(${blurEnd}px)`,
          opacity: opacityEnd
        }
      ],
      {
        id: 'background-blur',
        duration: 800,
        ease: 'easeInOutQuad'
      }
    );
  }, [createScrubTimeline]);

  // Slide-in animation for new elements
  const createSlideInAnimation = useCallback((
    targets: string | HTMLElement | NodeListOf<Element>,
    options: {
      direction?: 'left' | 'right' | 'top' | 'bottom';
      distance?: number;
      stagger?: number;
      delay?: number;
    } = {}
  ) => {
    const { direction = 'bottom', distance = 100, stagger = 100, delay = 0 } = options;

    let translateX = 0;
    let translateY = 0;

    switch (direction) {
      case 'left':
        translateX = -distance;
        break;
      case 'right':
        translateX = distance;
        break;
      case 'top':
        translateY = -distance;
        break;
      case 'bottom':
        translateY = distance;
        break;
    }

    return createScrubTimeline(
      targets,
      [
        {
          translateX,
          translateY,
          opacity: 0,
          scale: 0.8
        },
        {
          translateX: 0,
          translateY: 0,
          opacity: 1,
          scale: 1
        }
      ],
      {
        id: `slide-in-${direction}`,
        duration: 600,
        ease: 'easeOutExpo'
      }
    );
  }, [createScrubTimeline]);

  // GPU-accelerated transforms for performance
  const applyGPUTransforms = useCallback((
    element: HTMLElement,
    transforms: Record<string, any>
  ) => {
    const gpuTransforms = {
      transform: Object.entries(transforms)
        .map(([prop, value]) => `${prop}(${value})`)
        .join(' '),
      willChange: 'transform'
    };

    Object.assign(element.style, gpuTransforms);

    // Reset willChange after animation completes
    setTimeout(() => {
      element.style.willChange = 'auto';
    }, 100);
  }, []);

  useEffect(() => {
    if (initialized.current || typeof window === "undefined") return;

    initialized.current = true;

    // Simplified fade in animations for sections only
    gsap.utils.toArray(".fade-in-section").forEach((section: any) => {
      gsap.fromTo(
        section,
        {
          opacity: 0,
          y: 30,
        },
        {
          opacity: 1,
          y: 0,
          duration: 0.6,
          ease: "power2.out",
          scrollTrigger: {
            trigger: section,
            start: "top 85%",
            toggleActions: "play none none none",
            once: true,
          },
        }
      );
    });

    // Simplified project card animations
    gsap.utils.toArray(".project-card").forEach((card: any, index) => {
      gsap.fromTo(
        card,
        {
          opacity: 0,
          y: 20,
        },
        {
          opacity: 1,
          y: 0,
          duration: 0.5,
          delay: Math.min(index * 0.05, 0.3),
          ease: "power2.out",
          scrollTrigger: {
            trigger: card,
            start: "top 90%",
            toggleActions: "play none none none",
            once: true,
          },
        }
      );
    });

    // Cleanup function
    return () => {
      ScrollTrigger.getAll().forEach((trigger) => trigger.kill());
      animeTimelines.current.clear();
    };
  }, []);
}
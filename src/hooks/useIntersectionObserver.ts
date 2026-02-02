"use client";

import { useEffect, useRef, useState, useCallback, useMemo } from "react";

interface UseIntersectionObserverOptions {
  threshold?: number;
  rootMargin?: string;
  triggerOnce?: boolean;
}

export function useIntersectionObserver(
  options: UseIntersectionObserverOptions = {}
) {
  const { threshold = 0.1, rootMargin = "0px", triggerOnce = true } = options;
  const [isIntersecting, setIsIntersecting] = useState(false);
  const [hasTriggered, setHasTriggered] = useState(false);
  const ref = useRef<HTMLElement>(null);

  // Memoize observer config to prevent unnecessary re-creations
  const observerConfig = useMemo(() => ({
    threshold,
    rootMargin
  }), [threshold, rootMargin]);

  const handleIntersection = useCallback(([entry]: IntersectionObserverEntry[]) => {
    const isElementIntersecting = entry.isIntersecting;

    if (isElementIntersecting && !hasTriggered) {
      setIsIntersecting(true);
      if (triggerOnce) {
        setHasTriggered(true);
      }
    } else if (!triggerOnce) {
      setIsIntersecting(isElementIntersecting);
    }
  }, [hasTriggered, triggerOnce]);

  useEffect(() => {
    const element = ref.current;
    if (!element) return;

    const observer = new IntersectionObserver(handleIntersection, observerConfig);

    observer.observe(element);

    return () => {
      observer.unobserve(element);
    };
  }, [handleIntersection, observerConfig]);

  return { ref, isIntersecting };
}
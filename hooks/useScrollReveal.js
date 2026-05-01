'use client';

import { useEffect, useRef, useCallback } from 'react';

/**
 * Hook that triggers a reveal animation when elements enter the viewport.
 * Adds 'revealed' class to elements with 'reveal' class.
 * @param {Object} options - IntersectionObserver options
 */
export function useScrollReveal(options = {}) {
  const containerRef = useRef(null);

  const observe = useCallback(() => {
    const container = containerRef.current;
    if (!container) return;

    /* Respect reduced motion preference */
    const prefersReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (prefersReducedMotion) {
      container.querySelectorAll('.reveal').forEach((el) => el.classList.add('revealed'));
      return;
    }

    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add('revealed');
            observer.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.1, rootMargin: '0px 0px -60px 0px', ...options }
    );

    container.querySelectorAll('.reveal').forEach((el) => observer.observe(el));

    return () => observer.disconnect();
  }, [options]);

  useEffect(() => {
    const cleanup = observe();
    return cleanup;
  }, [observe]);

  return containerRef;
}

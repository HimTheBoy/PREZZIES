'use client';

import { useEffect, useRef, useState, useCallback } from 'react';
import { isTouchDevice, lerp } from '@/lib/utils';
import styles from './CustomCursor.module.css';

/**
 * Custom cursor with dot + ring that follows mouse with lerp smoothing.
 * Morphs into an organic "sneaker" blob on product card hover.
 *
 * Architecture:
 * - The .cursor wrapper is translated to follow the mouse.
 * - The .dot and .ring are centered inside the wrapper via flex.
 * - The translate offset centres the wrapper on the actual mouse point.
 */
const CURSOR_SIZE = 40; /* must match .dot width/height */

export default function CustomCursor() {
  const cursorRef = useRef(null);
  const [cursorState, setCursorState] = useState('default');
  const mousePos = useRef({ x: -100, y: -100 });
  const cursorPos = useRef({ x: -100, y: -100 });
  const rafId = useRef(null);
  const [isVisible, setIsVisible] = useState(false);

  const animate = useCallback(() => {
    cursorPos.current.x = lerp(cursorPos.current.x, mousePos.current.x, 0.15);
    cursorPos.current.y = lerp(cursorPos.current.y, mousePos.current.y, 0.15);

    if (cursorRef.current) {
      const half = CURSOR_SIZE / 2;
      cursorRef.current.style.transform =
        `translate3d(${cursorPos.current.x - half}px, ${cursorPos.current.y - half}px, 0)`;
    }

    rafId.current = requestAnimationFrame(animate);
  }, []);

  useEffect(() => {
    if (isTouchDevice()) return;

    const prefersReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (prefersReducedMotion) return;

    /* Add custom-cursor-active class to <html> to hide native cursor */
    document.documentElement.classList.add('custom-cursor-active');

    const handleMouseMove = (event) => {
      mousePos.current = { x: event.clientX, y: event.clientY };
      if (!isVisible) setIsVisible(true);
    };

    const handleMouseOver = (event) => {
      const productTarget = event.target.closest('[data-cursor="product"]');
      const interactiveTarget = event.target.closest('a, button, [data-cursor="pointer"]');

      if (productTarget) {
        setCursorState('product');
      } else if (interactiveTarget) {
        setCursorState('hover');
      }
    };

    const handleMouseOut = (event) => {
      const target = event.target.closest('a, button, [data-cursor="pointer"], [data-cursor="product"]');
      if (target) {
        setCursorState('default');
      }
    };

    const handleMouseLeave = () => setIsVisible(false);
    const handleMouseEnter = () => setIsVisible(true);

    document.addEventListener('mousemove', handleMouseMove, { passive: true });
    document.addEventListener('mouseover', handleMouseOver, { passive: true });
    document.addEventListener('mouseout', handleMouseOut, { passive: true });
    document.documentElement.addEventListener('mouseleave', handleMouseLeave);
    document.documentElement.addEventListener('mouseenter', handleMouseEnter);

    rafId.current = requestAnimationFrame(animate);

    return () => {
      document.documentElement.classList.remove('custom-cursor-active');
      document.removeEventListener('mousemove', handleMouseMove);
      document.removeEventListener('mouseover', handleMouseOver);
      document.removeEventListener('mouseout', handleMouseOut);
      document.documentElement.removeEventListener('mouseleave', handleMouseLeave);
      document.documentElement.removeEventListener('mouseenter', handleMouseEnter);
      if (rafId.current) cancelAnimationFrame(rafId.current);
    };
  }, [animate, isVisible]);

  /* Don't render on touch devices */
  if (typeof window !== 'undefined' && isTouchDevice()) return null;

  const cursorClasses = [
    styles.cursor,
    isVisible ? styles.cursorVisible : '',
    cursorState === 'hover' ? styles.cursorHover : '',
    cursorState === 'product' ? styles.cursorProduct : '',
  ].filter(Boolean).join(' ');

  return (
    <div ref={cursorRef} className={cursorClasses} aria-hidden="true">
      <div className={styles.dot} />
      <div className={styles.ring} />
      {cursorState === 'product' && (
        <span className={styles.label}>VIEW</span>
      )}
    </div>
  );
}

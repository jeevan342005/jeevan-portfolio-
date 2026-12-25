import { useEffect, useRef, useState } from 'react';
import { createPortal } from 'react-dom';
import { motion, useMotionValue, useReducedMotion, useSpring } from 'framer-motion';

const INTERACTIVE_SELECTOR =
  'a, button, [role="button"], input, textarea, select, .project-card, .tech-tile, .service-trigger';

/**
 * Desktop-only crimson glowing cursor dot and trailing translucent ring.
 */
export default function CustomCursor() {
  const reduceMotion = useReducedMotion();
  const [enabled, setEnabled] = useState(false);

  const dotRef = useRef(null);
  const ringRef = useRef(null);

  const rawX = useMotionValue(-100);
  const rawY = useMotionValue(-100);

  const dotX = useSpring(rawX, { stiffness: 720, damping: 42, mass: 0.2 });
  const dotY = useSpring(rawY, { stiffness: 720, damping: 42, mass: 0.2 });
  const ringX = useSpring(rawX, { stiffness: 190, damping: 24, mass: 0.55 });
  const ringY = useSpring(rawY, { stiffness: 190, damping: 24, mass: 0.55 });

  useEffect(() => {
    const query = window.matchMedia('(hover: hover) and (pointer: fine)');
    const sync = () => setEnabled(query.matches && !reduceMotion);
    sync();
    query.addEventListener?.('change', sync);
    return () => query.removeEventListener?.('change', sync);
  }, [reduceMotion]);

  useEffect(() => {
    if (!enabled) {
      document.documentElement.classList.remove('has-custom-cursor');
      return undefined;
    }

    document.documentElement.classList.add('has-custom-cursor');

    const setVisible = (visible) => {
      const value = visible ? 'true' : 'false';
      if (dotRef.current) dotRef.current.dataset.visible = value;
      if (ringRef.current) ringRef.current.dataset.visible = value;
    };

    const handleMove = (event) => {
      rawX.set(event.clientX);
      rawY.set(event.clientY);
      setVisible(true);

      const hovering = Boolean(event.target?.closest?.(INTERACTIVE_SELECTOR));
      if (ringRef.current) ringRef.current.dataset.hover = hovering ? 'true' : 'false';
      if (dotRef.current) dotRef.current.dataset.hover = hovering ? 'true' : 'false';
    };

    const handleDown = () => {
      if (ringRef.current) ringRef.current.dataset.pressed = 'true';
    };

    const handleUp = () => {
      if (ringRef.current) ringRef.current.dataset.pressed = 'false';
    };

    const handleLeave = () => setVisible(false);

    window.addEventListener('pointermove', handleMove, { passive: true });
    window.addEventListener('pointerdown', handleDown, { passive: true });
    window.addEventListener('pointerup', handleUp, { passive: true });
    document.addEventListener('mouseleave', handleLeave);

    return () => {
      document.documentElement.classList.remove('has-custom-cursor');
      window.removeEventListener('pointermove', handleMove);
      window.removeEventListener('pointerdown', handleDown);
      window.removeEventListener('pointerup', handleUp);
      document.removeEventListener('mouseleave', handleLeave);
    };
  }, [enabled, rawX, rawY]);

  if (!enabled || typeof document === 'undefined') return null;

  return createPortal(
    <>
      <motion.div
        ref={ringRef}
        className="custom-cursor-ring"
        aria-hidden="true"
        data-visible="false"
        data-hover="false"
        data-pressed="false"
        style={{ x: ringX, y: ringY }}
      />
      <motion.div
        ref={dotRef}
        className="custom-cursor-dot"
        aria-hidden="true"
        data-visible="false"
        data-hover="false"
        style={{ x: dotX, y: dotY }}
      />
    </>,
    document.body,
  );
}

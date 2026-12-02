import { useRef } from 'react';
import { motion, useMotionValue, useReducedMotion, useSpring } from 'framer-motion';

/**
 * Subtle magnetic hover wrapper that preserves keyboard accessibility and disables on touch/reduced motion.
 */
export default function Magnetic({ children, strength = 0.24, className = '' }) {
  const ref = useRef(null);
  const reduceMotion = useReducedMotion();

  const rawX = useMotionValue(0);
  const rawY = useMotionValue(0);
  const x = useSpring(rawX, { stiffness: 240, damping: 18, mass: 0.4 });
  const y = useSpring(rawY, { stiffness: 240, damping: 18, mass: 0.4 });

  const handleMouseMove = (event) => {
    if (
      reduceMotion ||
      window.matchMedia('(pointer: coarse), (max-width: 760px)').matches ||
      !ref.current
    ) {
      return;
    }

    const bounds = ref.current.getBoundingClientRect();
    const offsetX = (event.clientX - (bounds.left + bounds.width / 2)) * strength;
    const offsetY = (event.clientY - (bounds.top + bounds.height / 2)) * strength;

    rawX.set(Math.max(-9, Math.min(9, offsetX)));
    rawY.set(Math.max(-7, Math.min(7, offsetY)));
  };

  const handleMouseLeave = () => {
    rawX.set(0);
    rawY.set(0);
  };

  return (
    <motion.div
      ref={ref}
      className={className ? `magnetic-wrap ${className}` : 'magnetic-wrap'}
      style={reduceMotion ? undefined : { x, y }}
      onMouseMove={handleMouseMove}
      onMouseLeave={handleMouseLeave}
    >
      {children}
    </motion.div>
  );
}

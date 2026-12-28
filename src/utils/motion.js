/**
 * Shared cinematic motion primitives and easing curves for Jeevan K R portfolio.
 * Designed to keep entrances crisp, GPU-friendly, and respectful of reduced motion.
 */

export const CINEMATIC_EASE = [0.22, 1, 0.36, 1];
export const SOFT_EASE = [0.16, 1, 0.3, 1];

export const VIEWPORT_CONFIG = {
  once: true,
  amount: 0.2,
};

export const fadeUpVariant = (delay = 0, distance = 22) => ({
  hidden: { opacity: 0, y: distance },
  visible: {
    opacity: 1,
    y: 0,
    transition: {
      duration: 0.72,
      delay,
      ease: CINEMATIC_EASE,
    },
  },
});

export const staggerContainerVariant = (staggerChildren = 0.08, delayChildren = 0.05) => ({
  hidden: { opacity: 0 },
  visible: {
    opacity: 1,
    transition: {
      staggerChildren,
      delayChildren,
    },
  },
});

export const staggerItemVariant = {
  hidden: { opacity: 0, y: 18 },
  visible: {
    opacity: 1,
    y: 0,
    transition: {
      duration: 0.6,
      ease: CINEMATIC_EASE,
    },
  },
};

export const dividerLineVariant = {
  hidden: { scaleX: 0, opacity: 0.2 },
  visible: {
    scaleX: 1,
    opacity: 1,
    transition: {
      duration: 0.95,
      delay: 0.15,
      ease: CINEMATIC_EASE,
    },
  },
};

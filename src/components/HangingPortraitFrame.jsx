import { useRef, useState } from 'react';
import { motion, useMotionValue, useReducedMotion, useSpring, useTransform } from 'framer-motion';
import { User } from 'lucide-react';

/**
 * Tilted hanging glass frame with suspension strings, continuous swing, 3D mouse tilt, and fallback placeholder.
 */
export default function HangingPortraitFrame({ portrait }) {
  const stageRef = useRef(null);
  const [imageFailed, setImageFailed] = useState(false);
  const reduceMotion = useReducedMotion();

  const pointerX = useMotionValue(0);
  const pointerY = useMotionValue(0);
  const smoothX = useSpring(pointerX, { stiffness: 120, damping: 18, mass: 0.55 });
  const smoothY = useSpring(pointerY, { stiffness: 120, damping: 18, mass: 0.55 });

  const rotateY = useTransform(smoothX, [-0.5, 0.5], [-8, 8]);
  const rotateX = useTransform(smoothY, [-0.5, 0.5], [7, -7]);

  const handleMouseMove = (event) => {
    if (reduceMotion || window.matchMedia('(max-width: 760px)').matches) return;
    const bounds = stageRef.current?.getBoundingClientRect();
    if (!bounds) return;

    pointerX.set((event.clientX - bounds.left) / bounds.width - 0.5);
    pointerY.set((event.clientY - bounds.top) / bounds.height - 0.5);
  };

  const handleMouseLeave = () => {
    pointerX.set(0);
    pointerY.set(0);
  };

  return (
    <motion.div
      ref={stageRef}
      className="hanging-stage"
      onMouseMove={handleMouseMove}
      onMouseLeave={handleMouseLeave}
      initial={reduceMotion ? false : { opacity: 0, y: 28 }}
      whileInView={reduceMotion ? undefined : { opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.2 }}
      transition={{ duration: 0.85, ease: [0.22, 1, 0.36, 1] }}
    >
      <div className="hanging-frame-glow" aria-hidden="true" />
      <div className="hanging-anchor-pin" aria-hidden="true" />

      <motion.div
        className="hanging-pendulum"
        animate={reduceMotion ? undefined : { rotate: [-1.8, 1.8, -1.8] }}
        transition={
          reduceMotion
            ? undefined
            : { duration: 6.4, repeat: Infinity, ease: 'easeInOut' }
        }
      >
        <svg className="hanging-strings" viewBox="0 0 320 68" fill="none" aria-hidden="true">
          <line x1="160" y1="2" x2="48" y2="66" stroke="rgba(255, 255, 255, 0.28)" strokeWidth="1.2" />
          <line x1="160" y1="2" x2="272" y2="66" stroke="rgba(255, 255, 255, 0.28)" strokeWidth="1.2" />
          <circle cx="48" cy="64" r="3" fill="#ff385b" />
          <circle cx="272" cy="64" r="3" fill="#ff385b" />
        </svg>

        <motion.figure
          className="hanging-frame-card"
          style={reduceMotion ? { rotate: -2.2 } : { rotate: -2.2, rotateX, rotateY }}
        >
          <div className="hanging-frame-inner">
            <div className="hanging-frame-backdrop" aria-hidden="true" />
            {!imageFailed ? (
              <img
                className="hanging-portrait-img"
                src={portrait.src}
                alt={portrait.alt}
                loading="lazy"
                decoding="async"
                draggable="false"
                onError={() => setImageFailed(true)}
              />
            ) : (
              <div className="hanging-portrait-fallback" role="img" aria-label={portrait.alt}>
                <User size={46} strokeWidth={1.3} aria-hidden="true" />
                <span>PORTRAIT PLACEHOLDER</span>
                <small>about-fullbody.png unavailable</small>
              </div>
            )}
          </div>

          <figcaption className="hanging-frame-caption">
            <span>{portrait.tag}</span>
            <i>{portrait.caption}</i>
          </figcaption>
        </motion.figure>
      </motion.div>
    </motion.div>
  );
}

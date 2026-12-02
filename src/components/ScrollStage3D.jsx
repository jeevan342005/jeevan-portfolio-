import { useEffect, useRef, useState } from 'react';
import { motion, useReducedMotion, useScroll, useTransform } from 'framer-motion';

/**
 * Subtle hardware-accelerated 3D scroll transition wrapper for page sections.
 */
export default function ScrollStage3D({ children }) {
  const stageRef = useRef(null);
  const reduceMotion = useReducedMotion();
  const [compactViewport, setCompactViewport] = useState(false);

  useEffect(() => {
    const query = window.matchMedia('(max-width: 760px)');
    const sync = () => setCompactViewport(query.matches);
    sync();
    query.addEventListener?.('change', sync);
    return () => query.removeEventListener?.('change', sync);
  }, []);

  const { scrollYProgress } = useScroll({
    target: stageRef,
    offset: ['start end', 'end start'],
  });

  const opacity = useTransform(scrollYProgress, [0, 0.14, 0.86, 1], [0.76, 1, 1, 0.82]);
  const scale = useTransform(scrollYProgress, [0, 0.16, 0.84, 1], [0.975, 1, 1, 0.985]);
  const rotateX = useTransform(scrollYProgress, [0, 0.18, 0.82, 1], [2.4, 0, 0, -1.4]);
  const y = useTransform(scrollYProgress, [0, 0.16, 0.84, 1], [18, 0, 0, -12]);

  if (reduceMotion || compactViewport) {
    return <div className="scroll-stage-3d">{children}</div>;
  }

  return (
    <div ref={stageRef} className="scroll-stage-3d">
      <motion.div
        className="scroll-stage-inner"
        style={{ opacity, scale, rotateX, y }}
      >
        {children}
      </motion.div>
    </div>
  );
}

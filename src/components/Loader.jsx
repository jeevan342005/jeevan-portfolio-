import { useEffect, useState } from 'react';
import { motion, animate } from 'framer-motion';
import { site } from '../data/site';

export default function Loader({ onComplete }) {
  const [progress, setProgress] = useState(0);

  useEffect(() => {
    let timerId;
    const controls = animate(0, 100, {
      duration: 1.85,
      ease: [0.65, 0, 0.35, 1],
      onUpdate: (value) => setProgress(Math.round(value)),
      onComplete: () => {
        timerId = window.setTimeout(onComplete, 280);
      },
    });

    return () => {
      controls.stop();
      window.clearTimeout(timerId);
    };
  }, [onComplete]);

  return (
    <motion.div
      className="loader-screen"
      initial={{ opacity: 1 }}
      exit={{ opacity: 0, scale: 1.035, filter: 'blur(10px)' }}
      transition={{ duration: 0.72, ease: [0.76, 0, 0.24, 1] }}
      aria-label="Loading portfolio"
      role="status"
    >
      <div className="loader-content">
        <div className="loader-number-wrap">
          <motion.span
            className="loader-number"
            key={progress}
            initial={{ y: 8, opacity: 0.7 }}
            animate={{ y: 0, opacity: 1 }}
            transition={{ duration: 0.12 }}
          >
            {String(progress).padStart(2, '0')}
          </motion.span>
          <span className="loader-percent">%</span>
        </div>
        <div className="loader-track" aria-hidden="true">
          <motion.div className="loader-track-fill" style={{ width: `${progress}%` }} />
        </div>
        <p className="loader-tagline">
          {site.tagline.split('SOFTWARE')[0]}
          <span>SOFTWARE</span>
        </p>
      </div>
      <div className="loader-corner loader-corner-left">PORTFOLIO / 2026</div>
      <div className="loader-corner loader-corner-right">INITIALIZING EXPERIENCE</div>
    </motion.div>
  );
}

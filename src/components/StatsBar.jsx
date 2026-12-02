import { useEffect, useRef, useState } from 'react';
import { animate, motion, useInView, useReducedMotion } from 'framer-motion';
import { stats as defaultStats } from '../data/stats';

function AnimatedCounter({ value, suffix = '', isActive, delay = 0 }) {
  const reduceMotion = useReducedMotion();
  const [displayValue, setDisplayValue] = useState(reduceMotion ? value : 0);

  useEffect(() => {
    if (reduceMotion) {
      setDisplayValue(value);
      return undefined;
    }
    if (!isActive) return undefined;

    const controls = animate(0, value, {
      duration: 1.5,
      delay,
      ease: [0.22, 1, 0.36, 1],
      onUpdate: (latest) => setDisplayValue(Math.round(latest)),
    });

    return () => controls.stop();
  }, [value, isActive, delay, reduceMotion]);

  return (
    <span className="stat-value">
      <span className="stat-number">{displayValue}</span>
      {suffix && <span className="stat-suffix">{suffix}</span>}
    </span>
  );
}

/**
 * Glassmorphism statistics bar with viewport-triggered Framer Motion counters.
 */
export default function StatsBar({ items = defaultStats }) {
  const barRef = useRef(null);
  const reduceMotion = useReducedMotion();
  const isInView = useInView(barRef, { once: true, amount: 0.25 });

  return (
    <section className="stats-section section-shell" aria-label="Portfolio statistics">
      <motion.div
        ref={barRef}
        className="stats-bar"
        initial={reduceMotion ? false : { opacity: 0, y: 28 }}
        whileInView={reduceMotion ? undefined : { opacity: 1, y: 0 }}
        viewport={{ once: true, amount: 0.25 }}
        transition={{ duration: 0.8, ease: [0.22, 1, 0.36, 1] }}
      >
        <div className="stats-bar-glow" aria-hidden="true" />
        <div className="stats-grid">
          {items.map((stat, index) => (
            <motion.div
              key={stat.id}
              className="stat-item"
              initial={reduceMotion ? false : { opacity: 0, y: 16 }}
              whileInView={reduceMotion ? undefined : { opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.25 }}
              transition={{ duration: 0.6, delay: index * 0.08, ease: [0.22, 1, 0.36, 1] }}
            >
              <AnimatedCounter
                value={stat.value}
                suffix={stat.suffix}
                isActive={isInView}
                delay={0.12 + index * 0.08}
              />
              <span className="stat-label">{stat.label}</span>
              {stat.detail && <span className="stat-detail">{stat.detail}</span>}
            </motion.div>
          ))}
        </div>
      </motion.div>
    </section>
  );
}

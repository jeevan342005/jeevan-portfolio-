import { motion, useReducedMotion } from 'framer-motion';

/**
 * Reusable section header matching Phase 1 eyebrow and metallic display typography.
 */
export default function SectionHeader({ eyebrow, title, accent = '.', subtitle }) {
  const reduceMotion = useReducedMotion();

  return (
    <motion.header
      className="section-header"
      initial={reduceMotion ? false : { opacity: 0, y: 24 }}
      whileInView={reduceMotion ? undefined : { opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.35 }}
      transition={{ duration: 0.75, ease: [0.22, 1, 0.36, 1] }}
    >
      <div className="eyebrow">
        <span className="eyebrow-dot" aria-hidden="true" /> {eyebrow}
      </div>
      <div className="section-heading-row">
        <h2 className="section-title metallic-text">
          {title}
          {accent && <span className="hero-title-period">{accent}</span>}
        </h2>
        {subtitle && <p className="section-subtitle">{subtitle}</p>}
      </div>
    </motion.header>
  );
}

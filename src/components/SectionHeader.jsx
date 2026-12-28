import { motion, useReducedMotion } from 'framer-motion';
import { CINEMATIC_EASE, dividerLineVariant } from '../utils/motion';

/**
 * Reusable section header matching Phase 1 eyebrow, metallic display typography,
 * and a cinematic crimson hairline separator.
 */
export default function SectionHeader({ eyebrow, title, accent = '.', subtitle }) {
  const reduceMotion = useReducedMotion();

  return (
    <motion.header
      className="section-header"
      initial={reduceMotion ? false : { opacity: 0, y: 24 }}
      whileInView={reduceMotion ? undefined : { opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.3 }}
      transition={{ duration: 0.75, ease: CINEMATIC_EASE }}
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
      <motion.div
        className="section-divider-line"
        aria-hidden="true"
        variants={dividerLineVariant}
        initial={reduceMotion ? false : 'hidden'}
        whileInView={reduceMotion ? undefined : 'visible'}
        viewport={{ once: true, amount: 0.5 }}
      />
    </motion.header>
  );
}

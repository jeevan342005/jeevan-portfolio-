import { motion, useReducedMotion } from 'framer-motion';
import { aboutData } from '../data/about';
import HangingPortraitFrame from './HangingPortraitFrame';
import SectionHeader from './SectionHeader';

/**
 * About Me section with glass biography card, animated technology pills, and hanging portrait frame.
 */
export default function AboutSection() {
  const reduceMotion = useReducedMotion();

  return (
    <section id="about" className="about-section section-shell">
      <div className="about-ambient-glow" aria-hidden="true" />

      <SectionHeader
        eyebrow={aboutData.eyebrow}
        title={aboutData.title}
        accent="."
      />

      <div className="about-grid">
        <motion.div
          className="about-bio-card"
          initial={reduceMotion ? false : { opacity: 0, y: 26 }}
          whileInView={reduceMotion ? undefined : { opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.2 }}
          transition={{ duration: 0.75, ease: [0.22, 1, 0.36, 1] }}
        >
          <div className="about-card-topline" aria-hidden="true" />
          <span className="about-card-tag">PROFILE // 01</span>

          <p className="about-bio-text">{aboutData.bio}</p>

          <div className="about-tech-block">
            <h3 className="about-tech-heading">{aboutData.technologiesTitle}</h3>
            <ul className="about-tech-pills" aria-label="Core technologies">
              {aboutData.technologies.map((tech, index) => (
                <motion.li
                  key={tech}
                  className="about-tech-pill"
                  initial={reduceMotion ? false : { opacity: 0, y: 12, scale: 0.94 }}
                  whileInView={reduceMotion ? undefined : { opacity: 1, y: 0, scale: 1 }}
                  viewport={{ once: true, amount: 0.2 }}
                  transition={{
                    duration: 0.45,
                    delay: Math.min(index * 0.045, 0.36),
                    ease: [0.22, 1, 0.36, 1],
                  }}
                >
                  <span className="about-pill-dot" aria-hidden="true" />
                  {tech}
                </motion.li>
              ))}
            </ul>
          </div>
        </motion.div>

        <HangingPortraitFrame portrait={aboutData.portrait} />
      </div>
    </section>
  );
}

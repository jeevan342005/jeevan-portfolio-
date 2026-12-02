import { motion, useReducedMotion } from 'framer-motion';
import { BrainCircuit, Database, LayoutGrid, Server, Terminal } from 'lucide-react';
import { skillCategories, skillsMeta, techStackItems } from '../data/skills';
import SectionHeader from './SectionHeader';
import TechBrandIcon from './TechBrandIcon';

const CATEGORY_ICONS = {
  frontend: LayoutGrid,
  backend: Server,
  databases: Database,
  aiml: BrainCircuit,
  devops: Terminal,
};

/**
 * Technical Skills two-column glassmorphism grid and floating My Tech Stack tiles.
 */
export default function SkillsSection() {
  const reduceMotion = useReducedMotion();

  return (
    <section id="skills" className="skills-section section-shell">
      <div className="skills-ambient-glow" aria-hidden="true" />

      <SectionHeader
        eyebrow={skillsMeta.eyebrow}
        title={skillsMeta.title}
        accent="."
        subtitle={skillsMeta.subtitle}
      />

      <div className="skills-grid">
        {skillCategories.map((category, index) => {
          const IconComponent = CATEGORY_ICONS[category.icon] || Terminal;
          const isWide = index === skillCategories.length - 1 && skillCategories.length % 2 === 1;

          return (
            <motion.article
              key={category.id}
              className={isWide ? 'skill-card skill-card-wide' : 'skill-card'}
              initial={reduceMotion ? false : { opacity: 0, y: 24 }}
              whileInView={reduceMotion ? undefined : { opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.15 }}
              transition={{
                duration: 0.6,
                delay: Math.min(index * 0.07, 0.28),
                ease: [0.22, 1, 0.36, 1],
              }}
            >
              <div className="skill-card-topline" aria-hidden="true" />

              <div className="skill-card-head">
                <span className="skill-icon-box" aria-hidden="true">
                  <IconComponent size={19} strokeWidth={1.8} />
                </span>
                <div className="skill-heading-meta">
                  <span className="skill-index">{category.index}</span>
                  <h3 className="skill-category-title">{category.title}</h3>
                </div>
              </div>

              <ul className="skill-tags-list" aria-label={`${category.title} technologies`}>
                {category.tags.map((tag) => (
                  <li key={tag} className="skill-tag">
                    {tag}
                  </li>
                ))}
              </ul>
            </motion.article>
          );
        })}
      </div>

      <motion.div
        className="tech-stack-block"
        initial={reduceMotion ? false : { opacity: 0, y: 24 }}
        whileInView={reduceMotion ? undefined : { opacity: 1, y: 0 }}
        viewport={{ once: true, amount: 0.2 }}
        transition={{ duration: 0.7, ease: [0.22, 1, 0.36, 1] }}
      >
        <div className="tech-stack-header">
          <div className="eyebrow">
            <span className="eyebrow-dot" aria-hidden="true" /> {skillsMeta.stackTitle}
          </div>
          <p className="tech-stack-subtitle">{skillsMeta.stackSubtitle}</p>
        </div>

        <ul className="tech-stack-grid" aria-label="My Tech Stack">
          {techStackItems.map((item, index) => (
            <motion.li
              key={item.id}
              className="tech-tile-slot"
              animate={
                reduceMotion
                  ? undefined
                  : { y: index % 2 === 0 ? [-3, 3, -3] : [3, -3, 3] }
              }
              transition={
                reduceMotion
                  ? undefined
                  : {
                      duration: 4.4 + (index % 3) * 0.65,
                      repeat: Infinity,
                      ease: 'easeInOut',
                      delay: index * 0.14,
                    }
              }
            >
              <button
                type="button"
                className="tech-tile"
                aria-label={item.name}
                title={item.name}
              >
                <span className="tech-tile-tooltip" role="tooltip">
                  {item.name}
                </span>
                <span className="tech-tile-icon">
                  <TechBrandIcon id={item.id} />
                </span>
                <span className="tech-tile-name">{item.name}</span>
              </button>
            </motion.li>
          ))}
        </ul>
      </motion.div>
    </section>
  );
}

import { AnimatePresence, motion, useReducedMotion } from 'framer-motion';
import { ChevronDown } from 'lucide-react';

/**
 * Wide glassmorphism accordion card for a service & pricing tier.
 */
export default function ServiceAccordionItem({ service, index, isOpen, onToggle }) {
  const reduceMotion = useReducedMotion();
  const headerId = `service-trigger-${service.id}`;
  const panelId = `service-panel-${service.id}`;

  return (
    <motion.article
      className={isOpen ? 'service-card is-open' : 'service-card'}
      initial={reduceMotion ? false : { opacity: 0, y: 20 }}
      whileInView={reduceMotion ? undefined : { opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.15 }}
      transition={{ duration: 0.55, delay: Math.min(index * 0.06, 0.24), ease: [0.22, 1, 0.36, 1] }}
    >
      <div className="service-card-glow" aria-hidden="true" />

      <h3 className="service-heading-wrap">
        <button
          id={headerId}
          type="button"
          className="service-trigger"
          aria-expanded={isOpen}
          aria-controls={panelId}
          onClick={() => onToggle(service.id)}
        >
          <span className="service-trigger-left">
            <span className="service-index">{service.index}</span>
            <span className="service-title-group">
              <span className="service-title">{service.title}</span>
              {service.badge && <span className="service-badge">{service.badge}</span>}
            </span>
          </span>

          <span className="service-trigger-right">
            <span className="service-price-wrap">
              <span className="service-price-label">SUGGESTED RANGE</span>
              <span className="service-price">{service.priceRange}</span>
            </span>
            <span className="service-chevron" aria-hidden="true">
              <ChevronDown size={18} />
            </span>
          </span>
        </button>
      </h3>

      <AnimatePresence initial={false}>
        {isOpen && (
          <motion.div
            id={panelId}
            role="region"
            aria-labelledby={headerId}
            className="service-panel-wrap"
            initial={reduceMotion ? { opacity: 1 } : { height: 0, opacity: 0 }}
            animate={{ height: 'auto', opacity: 1 }}
            exit={reduceMotion ? { opacity: 0 } : { height: 0, opacity: 0 }}
            transition={
              reduceMotion
                ? { duration: 0.01 }
                : { height: { duration: 0.34, ease: [0.22, 1, 0.36, 1] }, opacity: { duration: 0.24 } }
            }
          >
            <div className="service-panel-inner">
              <p className="service-description">{service.description}</p>

              <div className="service-details-grid">
                <div className="service-deliverables-col">
                  <h4 className="modal-box-label">KEY DELIVERABLES</h4>
                  <ul className="modal-features-list">
                    {service.deliverables.map((item) => (
                      <li key={item}>{item}</li>
                    ))}
                  </ul>
                </div>

                <div className="service-tech-col">
                  <h4 className="modal-box-label">RELEVANT TECHNOLOGIES</h4>
                  <ul className="project-tech-list">
                    {service.technologies.map((tech) => (
                      <li key={tech} className="tech-tag">
                        {tech}
                      </li>
                    ))}
                  </ul>
                </div>
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </motion.article>
  );
}

import { useEffect, useRef } from 'react';
import { createPortal } from 'react-dom';
import { AnimatePresence, motion, useReducedMotion } from 'framer-motion';
import { ArrowUpRight, Code2, ExternalLink, X } from 'lucide-react';
import { CINEMATIC_EASE, fadeUpVariant } from '../utils/motion';
import ProjectThumbnail from './ProjectThumbnail';

function ModalLinkAction({ url, label, icon: Icon }) {
  if (!url) return null;

  return (
    <a
      className="button button-glass modal-action-link"
      href={url}
      target="_blank"
      rel="noopener noreferrer"
      data-cursor="cta"
      onClick={(event) => event.stopPropagation()}
    >
      <Icon size={15} aria-hidden="true" />
      <span>{label}</span>
      <ArrowUpRight size={14} aria-hidden="true" />
    </a>
  );
}

/**
 * Accessible glassmorphism modal showing full architecture details for a selected project.
 */
export default function ProjectModal({ project, onClose }) {
  const closeButtonRef = useRef(null);
  const reduceMotion = useReducedMotion();

  useEffect(() => {
    if (!project) return undefined;

    const previousFocus = document.activeElement;
    document.body.classList.add('modal-open');

    const focusTimer = window.setTimeout(() => {
      closeButtonRef.current?.focus();
    }, 30);

    const handleKeyDown = (event) => {
      if (event.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', handleKeyDown);

    return () => {
      window.clearTimeout(focusTimer);
      window.removeEventListener('keydown', handleKeyDown);
      document.body.classList.remove('modal-open');
      if (previousFocus && typeof previousFocus.focus === 'function') {
        previousFocus.focus();
      }
    };
  }, [project, onClose]);

  if (typeof document === 'undefined') return null;

  return createPortal(
    <AnimatePresence>
      {project && (
        <motion.div
          className="project-modal-backdrop"
          initial={reduceMotion ? { opacity: 1 } : { opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={reduceMotion ? { opacity: 0 } : { opacity: 0 }}
          transition={{ duration: 0.26, ease: 'easeOut' }}
          onClick={(event) => {
            if (event.target === event.currentTarget) onClose();
          }}
        >
          <motion.div
            className="project-modal-panel"
            role="dialog"
            aria-modal="true"
            aria-labelledby="project-modal-title"
            initial={reduceMotion ? false : { opacity: 0, y: 28, scale: 0.96, filter: 'blur(6px)' }}
            animate={{
              opacity: 1,
              y: 0,
              scale: 1,
              filter: 'blur(0px)',
              transitionEnd: { filter: 'none' },
            }}
            exit={reduceMotion ? { opacity: 0 } : { opacity: 0, y: 18, scale: 0.97 }}
            transition={{ duration: 0.36, ease: CINEMATIC_EASE }}
            onClick={(event) => event.stopPropagation()}
          >
            <div className="project-modal-topline" aria-hidden="true" />
            <div className="project-modal-glow" aria-hidden="true" />

            <header className="project-modal-header">
              <div className="project-modal-meta">
                <span className="project-index">{project.index}</span>
                <span className="project-category">{project.category}</span>
              </div>
              <button
                ref={closeButtonRef}
                type="button"
                className="project-modal-close"
                data-cursor="cta"
                onClick={onClose}
                aria-label="Close project details"
              >
                <X size={18} />
              </button>
            </header>

            <div className="project-modal-scroll" data-lenis-prevent>
              <motion.div
                key={project.id}
                initial={reduceMotion ? false : 'hidden'}
                animate="visible"
                variants={fadeUpVariant(0.04, 14)}
              >
                <h3 id="project-modal-title" className="project-modal-title metallic-text">
                  {project.name}
                  <span className="hero-title-period">.</span>
                </h3>

                <ProjectThumbnail type={project.visualType} variant="modal" />

                <p className="project-modal-summary">{project.fullDescription}</p>

                <div className="project-modal-grid">
                  <section className="modal-detail-box">
                    <h4 className="modal-box-label">PROBLEM STATEMENT</h4>
                    <p className="modal-box-text">{project.problem}</p>
                  </section>

                  <section className="modal-detail-box">
                    <h4 className="modal-box-label">SOLUTION ARCHITECTURE</h4>
                    <p className="modal-box-text">{project.solution}</p>
                  </section>
                </div>

                {project.dashboardModules?.length > 0 && (
                  <section className="modal-section-block">
                    <h4 className="modal-box-label">DASHBOARD MODULES</h4>
                    <div className="modal-modules-grid">
                      {project.dashboardModules.map((mod) => (
                        <div key={mod.code} className="modal-module-card">
                          <div className="modal-module-head">
                            <span className="modal-module-code">{mod.code}</span>
                            <span className="modal-module-name">{mod.name}</span>
                          </div>
                          <p className="modal-module-purpose">{mod.purpose}</p>
                        </div>
                      ))}
                    </div>
                  </section>
                )}

                {project.technicalPillars?.length > 0 && (
                  <section className="modal-section-block">
                    <div className="modal-pillars-stack">
                      {project.technicalPillars.map((pillar) => (
                        <div key={pillar.label} className="modal-detail-box">
                          <h4 className="modal-box-label">{pillar.label}</h4>
                          <p className="modal-box-text">{pillar.text}</p>
                        </div>
                      ))}
                    </div>
                  </section>
                )}

                <section className="modal-section-block">
                  <h4 className="modal-box-label">KEY FEATURES</h4>
                  <ul className={project.features.length > 6 ? 'modal-features-list modal-features-columns' : 'modal-features-list'}>
                    {project.features.map((feature) => (
                      <li key={feature}>{feature}</li>
                    ))}
                  </ul>
                </section>

                <section className="modal-section-block">
                  <h4 className="modal-box-label">TECHNOLOGY STACK</h4>
                  <ul className="project-tech-list">
                    {project.technologies.map((tech) => (
                      <li key={tech} className="tech-tag tech-tag-modal">
                        {tech}
                      </li>
                    ))}
                  </ul>
                </section>

                <footer className="project-modal-actions">
                  <ModalLinkAction
                    url={project.githubUrl}
                    label="GITHUB REPOSITORY"
                    icon={Code2}
                  />
                  <ModalLinkAction
                    url={project.liveUrl}
                    label="LIVE DEMO"
                    icon={ExternalLink}
                  />
                  {!project.githubUrl && !project.liveUrl && (
                    <p className="modal-links-note">
                      Repository and live deployment links are not yet published for this project.
                    </p>
                  )}
                </footer>
              </motion.div>
            </div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>,
    document.body,
  );
}

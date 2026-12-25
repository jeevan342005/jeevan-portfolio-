import { useRef } from 'react';
import { motion, useMotionValue, useReducedMotion, useSpring, useTransform } from 'framer-motion';
import { ArrowUpRight } from 'lucide-react';
import ProjectThumbnail from './ProjectThumbnail';

/**
 * Interactive glassmorphism project card with cursor-reactive 3D tilt and crimson spotlight glow.
 */
export default function ProjectCard({ project, index, onSelect }) {
  const cardRef = useRef(null);
  const reduceMotion = useReducedMotion();

  const pointerX = useMotionValue(0);
  const pointerY = useMotionValue(0);
  const smoothX = useSpring(pointerX, { stiffness: 160, damping: 22, mass: 0.5 });
  const smoothY = useSpring(pointerY, { stiffness: 160, damping: 22, mass: 0.5 });

  const rotateY = useTransform(smoothX, [-0.5, 0.5], [-5.5, 5.5]);
  const rotateX = useTransform(smoothY, [-0.5, 0.5], [5.5, -5.5]);

  const handleMouseMove = (event) => {
    const node = cardRef.current;
    if (!node || reduceMotion || window.matchMedia('(max-width: 760px)').matches) return;

    const bounds = node.getBoundingClientRect();
    const xRatio = (event.clientX - bounds.left) / bounds.width;
    const yRatio = (event.clientY - bounds.top) / bounds.height;

    pointerX.set(xRatio - 0.5);
    pointerY.set(yRatio - 0.5);
    node.style.setProperty('--spot-x', `${(xRatio * 100).toFixed(1)}%`);
    node.style.setProperty('--spot-y', `${(yRatio * 100).toFixed(1)}%`);
  };

  const handleMouseLeave = () => {
    pointerX.set(0);
    pointerY.set(0);
  };

  const handleCardClick = () => {
    if (window.getSelection()?.toString()) return;
    onSelect(project);
  };

  return (
    <motion.div
      className="project-card-slot"
      initial={reduceMotion ? false : { opacity: 0, y: 28 }}
      whileInView={reduceMotion ? undefined : { opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.15 }}
      transition={{ duration: 0.65, delay: Math.min(index * 0.08, 0.32), ease: [0.22, 1, 0.36, 1] }}
    >
      <motion.article
        ref={cardRef}
        className="project-card"
        style={reduceMotion ? undefined : { rotateX, rotateY }}
        onMouseMove={handleMouseMove}
        onMouseLeave={handleMouseLeave}
        onClick={handleCardClick}
      >
        <div className="project-card-spotlight" aria-hidden="true" />
        <div className="project-card-top">
          <span className="project-index">{project.index}</span>
          <span className="project-category">{project.category}</span>
        </div>

        <ProjectThumbnail type={project.visualType} variant="card" />

        <div className="project-card-body">
          <h3 className="project-title">{project.name}</h3>
          <p className="project-description">{project.shortDescription}</p>

          <ul className="project-tech-list" aria-label={`${project.name} technologies`}>
            {project.technologies.map((tech) => (
              <li key={tech} className="tech-tag">
                {tech}
              </li>
            ))}
          </ul>
        </div>

        <div className="project-card-footer">
          <button
            type="button"
            className="project-card-cta"
            onClick={(event) => {
              event.stopPropagation();
              onSelect(project);
            }}
            aria-label={`View details for ${project.name}`}
          >
            <span>VIEW DETAILS</span>
            <ArrowUpRight size={15} aria-hidden="true" />
          </button>
        </div>
      </motion.article>
    </motion.div>
  );
}

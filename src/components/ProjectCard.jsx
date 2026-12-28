import { useRef } from 'react';
import { motion, useMotionValue, useReducedMotion, useSpring, useTransform } from 'framer-motion';
import { ArrowUpRight, Sparkles } from 'lucide-react';
import ProjectThumbnail from './ProjectThumbnail';

/**
 * Interactive glassmorphism project card inside the 3D rolling carousel.
 * Active cards support subtle cursor-reactive tilt and open the modal on click;
 * adjacent cards rotate cleanly into center focus when clicked.
 */
export default function ProjectCard({
  project,
  index,
  isActive = true,
  isAdjacent = false,
  isVisible = true,
  onSelect,
  onFocusCard,
  canOpenOnClick,
}) {
  const cardRef = useRef(null);
  const reduceMotion = useReducedMotion();

  const pointerX = useMotionValue(0);
  const pointerY = useMotionValue(0);
  const smoothX = useSpring(pointerX, { stiffness: 165, damping: 22, mass: 0.5 });
  const smoothY = useSpring(pointerY, { stiffness: 165, damping: 22, mass: 0.5 });

  const rotateY = useTransform(smoothX, [-0.5, 0.5], [-4.5, 4.5]);
  const rotateX = useTransform(smoothY, [-0.5, 0.5], [4.5, -4.5]);

  const handleMouseMove = (event) => {
    const node = cardRef.current;
    if (
      !node ||
      !isActive ||
      reduceMotion ||
      window.matchMedia('(max-width: 760px)').matches
    ) {
      return;
    }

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
    if (canOpenOnClick && !canOpenOnClick()) return;
    if (window.getSelection()?.toString()) return;

    if (!isActive && onFocusCard) {
      onFocusCard(index);
      return;
    }
    onSelect(project);
  };

  const previewTechs = project.technologies.slice(0, 5);
  const extraTechCount = Math.max(0, project.technologies.length - previewTechs.length);

  return (
    <motion.article
      ref={cardRef}
      className={`project-card ${
        isActive ? 'is-active' : isAdjacent ? 'is-adjacent' : 'is-offstage'
      }`}
      data-cursor={isActive ? 'card' : 'focus'}
      style={reduceMotion || !isActive ? undefined : { rotateX, rotateY }}
      onMouseMove={handleMouseMove}
      onMouseLeave={handleMouseLeave}
      onClick={handleCardClick}
      aria-hidden={!isVisible}
    >
      <div className="project-card-spotlight" aria-hidden="true" />
      <div className="project-card-rim" aria-hidden="true" />

      <div className="project-card-top">
        <span className="project-index">
          {project.index || String(index + 1).padStart(2, '0')}
        </span>
        <div className="project-top-badges">
          {isActive && (
            <span className="project-active-pill">
              <Sparkles size={10} aria-hidden="true" />
              <span>FEATURED</span>
            </span>
          )}
          <span className="project-category">{project.category}</span>
        </div>
      </div>

      <ProjectThumbnail type={project.visualType} />

      <div className="project-card-body">
        <h3 className="project-title">{project.name}</h3>
        <p className="project-description">{project.shortDescription}</p>

        <ul className="project-tech-list" aria-label={`${project.name} technologies`}>
          {previewTechs.map((tech) => (
            <li key={tech} className="tech-tag">
              {tech}
            </li>
          ))}
          {extraTechCount > 0 && (
            <li className="tech-tag tech-tag-more">+{extraTechCount}</li>
          )}
        </ul>

        <div className="project-card-footer">
          <button
            type="button"
            className="project-card-cta"
            tabIndex={isVisible ? 0 : -1}
            data-cursor="cta"
            onClick={(event) => {
              event.stopPropagation();
              if (canOpenOnClick && !canOpenOnClick()) return;
              onSelect(project);
            }}
            aria-label={`View details for ${project.name}`}
          >
            <span>{isActive ? 'OPEN CASE STUDY' : 'VIEW DETAILS'}</span>
            <span className="project-cta-hint">
              {!isActive && <em className="project-focus-note">OR CLICK CARD TO FOCUS</em>}
              <ArrowUpRight size={15} aria-hidden="true" />
            </span>
          </button>
        </div>
      </div>
    </motion.article>
  );
}

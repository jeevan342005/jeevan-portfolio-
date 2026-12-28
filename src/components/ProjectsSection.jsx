import { useCallback, useEffect, useRef, useState } from 'react';
import { motion, useReducedMotion } from 'framer-motion';
import { ChevronLeft, ChevronRight, Pause, Play } from 'lucide-react';
import { projects } from '../data/projects';
import { CINEMATIC_EASE } from '../utils/motion';
import ProjectCard from './ProjectCard';
import ProjectModal from './ProjectModal';
import SectionHeader from './SectionHeader';

const AUTOPLAY_INTERVAL_MS = 5600;

/**
 * Signature 3D horizontal rolling carousel showcase for featured projects.
 * Supports desktop pointer dragging, mobile touch swipes, keyboard navigation,
 * direct project selection, optional autoplay, and detailed project modals.
 */
export default function ProjectsSection() {
  const [activeIndex, setActiveIndex] = useState(0);
  const [selectedProject, setSelectedProject] = useState(null);
  const [autoplayEnabled, setAutoplayEnabled] = useState(true);
  const [isHoverOrFocusPaused, setIsHoverOrFocusPaused] = useState(false);
  const [viewportMode, setViewportMode] = useState('desktop');
  const [dragDelta, setDragDelta] = useState(0);
  const [isDragging, setIsDragging] = useState(false);

  const reduceMotion = useReducedMotion();
  const dragStateRef = useRef({
    active: false,
    moved: false,
    startX: 0,
    startY: 0,
  });
  const suppressClickUntilRef = useRef(0);
  const total = projects.length;

  const closeModal = useCallback(() => setSelectedProject(null), []);

  useEffect(() => {
    const mobileQuery = window.matchMedia('(max-width: 760px)');
    const tabletQuery = window.matchMedia('(max-width: 1080px)');
    const syncViewport = () => {
      if (mobileQuery.matches) setViewportMode('mobile');
      else if (tabletQuery.matches) setViewportMode('tablet');
      else setViewportMode('desktop');
    };

    syncViewport();
    mobileQuery.addEventListener?.('change', syncViewport);
    tabletQuery.addEventListener?.('change', syncViewport);
    return () => {
      mobileQuery.removeEventListener?.('change', syncViewport);
      tabletQuery.removeEventListener?.('change', syncViewport);
    };
  }, []);

  const wrapIndex = useCallback(
    (index) => ((index % total) + total) % total,
    [total],
  );

  const goToIndex = useCallback(
    (nextIndex) => {
      setActiveIndex(wrapIndex(nextIndex));
    },
    [wrapIndex],
  );

  const stepBy = useCallback(
    (delta) => {
      setActiveIndex((prev) => wrapIndex(prev + delta));
    },
    [wrapIndex],
  );

  const canOpenOnClick = useCallback(
    () => Date.now() > suppressClickUntilRef.current,
    [],
  );

  // Tasteful autoplay: pauses automatically on hover, focus, drag, modal open, or reduced-motion.
  useEffect(() => {
    if (
      reduceMotion ||
      !autoplayEnabled ||
      isHoverOrFocusPaused ||
      isDragging ||
      selectedProject
    ) {
      return undefined;
    }

    const timer = window.setInterval(() => {
      setActiveIndex((prev) => wrapIndex(prev + 1));
    }, AUTOPLAY_INTERVAL_MS);

    return () => window.clearInterval(timer);
  }, [
    autoplayEnabled,
    isDragging,
    isHoverOrFocusPaused,
    reduceMotion,
    selectedProject,
    wrapIndex,
  ]);

  // Global pointer tracking while dragging inside carousel stage so child buttons remain clickable.
  useEffect(() => {
    const handlePointerMove = (event) => {
      const state = dragStateRef.current;
      if (!state.active) return;

      const dx = event.clientX - state.startX;
      const dy = event.clientY - state.startY;

      if (!state.moved && Math.abs(dx) > 10 && Math.abs(dx) > Math.abs(dy) * 1.15) {
        state.moved = true;
        setIsDragging(true);
      }

      if (state.moved) {
        const clamped = Math.max(-150, Math.min(150, dx * 0.48));
        setDragDelta(clamped);
      }
    };

    const handlePointerEnd = (event) => {
      const state = dragStateRef.current;
      if (!state.active) return;

      const dx = event.clientX - state.startX;
      const wasDragged = state.moved;

      state.active = false;
      state.moved = false;
      setIsDragging(false);
      setDragDelta(0);

      if (wasDragged) {
        suppressClickUntilRef.current = Date.now() + 200;
        if (dx <= -42) {
          stepBy(1);
        } else if (dx >= 42) {
          stepBy(-1);
        }
      }
    };

    window.addEventListener('pointermove', handlePointerMove);
    window.addEventListener('pointerup', handlePointerEnd);
    window.addEventListener('pointercancel', handlePointerEnd);

    return () => {
      window.removeEventListener('pointermove', handlePointerMove);
      window.removeEventListener('pointerup', handlePointerEnd);
      window.removeEventListener('pointercancel', handlePointerEnd);
    };
  }, [stepBy]);

  const handleStagePointerDown = (event) => {
    if (event.pointerType === 'mouse' && event.button !== 0) return;
    dragStateRef.current = {
      active: true,
      moved: false,
      startX: event.clientX,
      startY: event.clientY,
    };
  };

  const handleCarouselKeyDown = (event) => {
    if (selectedProject) return;

    if (event.key === 'ArrowRight') {
      event.preventDefault();
      stepBy(1);
    } else if (event.key === 'ArrowLeft') {
      event.preventDefault();
      stepBy(-1);
    } else if (event.key === 'Home') {
      event.preventDefault();
      goToIndex(0);
    } else if (event.key === 'End') {
      event.preventDefault();
      goToIndex(total - 1);
    }
  };

  const spreadX =
    viewportMode === 'mobile' ? 236 : viewportMode === 'tablet' ? 326 : 428;
  const sideRotateY =
    viewportMode === 'mobile' ? 12 : viewportMode === 'tablet' ? 18 : 22;
  const sideScale =
    viewportMode === 'mobile' ? 0.85 : viewportMode === 'tablet' ? 0.84 : 0.86;
  const sideOpacity =
    viewportMode === 'mobile' ? 0.42 : viewportMode === 'tablet' ? 0.6 : 0.7;
  const progressPercent = ((activeIndex + 1) / total) * 100;
  const activeProject = projects[activeIndex];

  return (
    <section id="projects" className="projects-section section-shell">
      <div className="projects-ambient-glow" aria-hidden="true" />

      <SectionHeader
        eyebrow="FEATURED WORK"
        title="PROJECTS"
        accent="."
        subtitle="Explore my featured AI, security, graph intelligence, and full-stack builds in an interactive 3D showcase."
      />

      <motion.div
        className="projects-carousel-region"
        role="region"
        aria-roledescription="carousel"
        aria-label="Featured projects 3D showcase"
        tabIndex={0}
        onKeyDown={handleCarouselKeyDown}
        onMouseEnter={() => setIsHoverOrFocusPaused(true)}
        onMouseLeave={() => setIsHoverOrFocusPaused(false)}
        onFocusCapture={() => setIsHoverOrFocusPaused(true)}
        onBlurCapture={(event) => {
          if (!event.currentTarget.contains(event.relatedTarget)) {
            setIsHoverOrFocusPaused(false);
          }
        }}
        initial={reduceMotion ? false : { opacity: 0, y: 26 }}
        whileInView={reduceMotion ? undefined : { opacity: 1, y: 0 }}
        viewport={{ once: true, amount: 0.15 }}
        transition={{ duration: 0.75, ease: CINEMATIC_EASE }}
      >
        <div className="carousel-hud-top">
          <div className="carousel-counter-group">
            <span className="carousel-counter-numbers" aria-live="polite">
              <strong>{String(activeIndex + 1).padStart(2, '0')}</strong>
              <span>/</span>
              <span>{String(total).padStart(2, '0')}</span>
            </span>
            <span className="carousel-active-label">{activeProject.name}</span>
          </div>

          <div className="carousel-hud-actions">
            <span className="carousel-interaction-hint">
              DRAG, SWIPE, OR USE ARROWS
            </span>
            {!reduceMotion && (
              <button
                type="button"
                className="carousel-autoplay-btn"
                onClick={() => setAutoplayEnabled((prev) => !prev)}
                aria-pressed={autoplayEnabled}
                aria-label={autoplayEnabled ? 'Pause project autoplay' : 'Play project autoplay'}
              >
                {autoplayEnabled ? (
                  <>
                    <Pause size={12} aria-hidden="true" />
                    <span>AUTOPLAY</span>
                  </>
                ) : (
                  <>
                    <Play size={12} aria-hidden="true" />
                    <span>PAUSED</span>
                  </>
                )}
              </button>
            )}
          </div>
        </div>

        <div
          className={`carousel-stage ${isDragging ? 'is-dragging' : ''}`}
          data-cursor="drag"
          onPointerDown={handleStagePointerDown}
        >
          <div className="carousel-stage-glow" aria-hidden="true" />
          <div className="carousel-track">
            {projects.map((project, index) => {
              let diff = index - activeIndex;
              if (diff > total / 2) diff -= total;
              if (diff < -total / 2) diff += total;

              const absDiff = Math.abs(diff);
              const isActive = diff === 0;
              const isVisible = absDiff <= 1;

              const targetX =
                (isVisible ? diff * spreadX : diff * spreadX * 1.48) +
                (isDragging ? dragDelta : 0);
              const targetZ = isActive ? 48 : absDiff === 1 ? -70 : -180;
              const targetScale = isActive ? 1 : absDiff === 1 ? sideScale : 0.7;
              const targetRotateY = isActive
                ? dragDelta * 0.04
                : diff > 0
                  ? -sideRotateY
                  : sideRotateY;
              const targetOpacity = isActive ? 1 : absDiff === 1 ? sideOpacity : 0;

              return (
                <motion.div
                  key={project.id}
                  className={`carousel-card-slot ${isActive ? 'is-center' : ''}`}
                  style={{
                    zIndex: isActive ? 10 : absDiff === 1 ? 5 : 1,
                    pointerEvents: isVisible ? 'auto' : 'none',
                  }}
                  initial={false}
                  animate={
                    reduceMotion
                      ? {
                          x: targetX,
                          scale: targetScale,
                          opacity: targetOpacity,
                        }
                      : {
                          x: targetX,
                          z: targetZ,
                          scale: targetScale,
                          rotateY: targetRotateY,
                          opacity: targetOpacity,
                        }
                  }
                  transition={
                    reduceMotion
                      ? { duration: 0.01 }
                      : isDragging
                        ? { type: 'tween', duration: 0.05 }
                        : {
                            type: 'spring',
                            stiffness: 215,
                            damping: 26,
                            mass: 0.9,
                          }
                  }
                >
                  <ProjectCard
                    project={project}
                    index={index}
                    isActive={isActive}
                    isAdjacent={absDiff === 1}
                    isVisible={isVisible}
                    onSelect={setSelectedProject}
                    onFocusCard={goToIndex}
                    canOpenOnClick={canOpenOnClick}
                  />
                </motion.div>
              );
            })}
          </div>
        </div>

        <div className="carousel-controls-bar">
          <div className="carousel-arrow-group">
            <button
              type="button"
              className="carousel-nav-btn"
              onClick={() => stepBy(-1)}
              aria-label="Previous project"
            >
              <ChevronLeft size={18} aria-hidden="true" />
            </button>
            <button
              type="button"
              className="carousel-nav-btn"
              onClick={() => stepBy(1)}
              aria-label="Next project"
            >
              <ChevronRight size={18} aria-hidden="true" />
            </button>
          </div>

          <div className="carousel-progress-shell" aria-hidden="true">
            <motion.div
              className="carousel-progress-fill"
              animate={{ width: `${progressPercent}%` }}
              transition={{ duration: reduceMotion ? 0.01 : 0.45, ease: CINEMATIC_EASE }}
            />
          </div>

          <div className="carousel-selector-strip" role="tablist" aria-label="Select featured project">
            {projects.map((project, index) => {
              const selected = index === activeIndex;
              return (
                <button
                  key={project.id}
                  type="button"
                  role="tab"
                  aria-selected={selected}
                  className={`carousel-dot-pill ${selected ? 'is-selected' : ''}`}
                  onClick={() => goToIndex(index)}
                  aria-label={`Select project ${index + 1}: ${project.name}`}
                >
                  <span className="carousel-dot-num">
                    {String(index + 1).padStart(2, '0')}
                  </span>
                  <span className="carousel-dot-name">{project.name}</span>
                </button>
              );
            })}
          </div>
        </div>
      </motion.div>

      <ProjectModal project={selectedProject} onClose={closeModal} />
    </section>
  );
}

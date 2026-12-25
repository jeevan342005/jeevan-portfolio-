import { useEffect, useRef, useState } from 'react';
import {
  motion,
  useMotionValue,
  useReducedMotion,
  useScroll,
  useSpring,
  useTransform,
} from 'framer-motion';
import { ArrowDown, ArrowUpRight, MoveDownRight } from 'lucide-react';
import { site } from '../data/site';
import Magnetic from './Magnetic';

export default function Hero() {
  const sectionRef = useRef(null);
  const reduceMotion = useReducedMotion();
  const [viewportMode, setViewportMode] = useState('desktop');

  useEffect(() => {
    const mobileQuery = window.matchMedia('(max-width: 760px)');
    const tabletQuery = window.matchMedia('(max-width: 1050px)');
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

  const isMobile = viewportMode === 'mobile';
  const isTablet = viewportMode === 'tablet';
  const interactive3D = !reduceMotion && !isMobile;
  const tiltFactor = isTablet ? 0.55 : 1;

  // Pointer 3D tilt & multi-layer parallax springs
  const pointerX = useMotionValue(0);
  const pointerY = useMotionValue(0);
  const smoothX = useSpring(pointerX, { stiffness: 75, damping: 20, mass: 0.65 });
  const smoothY = useSpring(pointerY, { stiffness: 75, damping: 20, mass: 0.65 });

  const rotateY = useTransform(smoothX, [-1, 1], [-5 * tiltFactor, 5 * tiltFactor]);
  const rotateX = useTransform(smoothY, [-1, 1], [4 * tiltFactor, -4 * tiltFactor]);
  const portraitRotateY = useTransform(smoothX, [-1, 1], [-4.5 * tiltFactor, 4.5 * tiltFactor]);
  const portraitRotateX = useTransform(smoothY, [-1, 1], [3.5 * tiltFactor, -3.5 * tiltFactor]);

  // Distinct parallax speeds per depth layer (glass panels, red aura, foreground portrait)
  const panelBackX = useTransform(smoothX, [-1, 1], [-7 * tiltFactor, 7 * tiltFactor]);
  const panelBackY = useTransform(smoothY, [-1, 1], [-5 * tiltFactor, 5 * tiltFactor]);
  const panelFrontX = useTransform(smoothX, [-1, 1], [-14 * tiltFactor, 14 * tiltFactor]);
  const panelFrontY = useTransform(smoothY, [-1, 1], [-10 * tiltFactor, 10 * tiltFactor]);
  const auraX = useTransform(smoothX, [-1, 1], [-24 * tiltFactor, 24 * tiltFactor]);
  const auraY = useTransform(smoothY, [-1, 1], [-16 * tiltFactor, 16 * tiltFactor]);
  const portraitX = useTransform(smoothX, [-1, 1], [18 * tiltFactor, -18 * tiltFactor]);
  const portraitY = useTransform(smoothY, [-1, 1], [13 * tiltFactor, -13 * tiltFactor]);

  // Scroll-driven depth recession & smooth transition toward Statistics section
  const { scrollYProgress } = useScroll({
    target: sectionRef,
    offset: ['start start', 'end start'],
  });

  const portraitScrollScale = useTransform(scrollYProgress, [0, 0.85], [1, 0.86]);
  const portraitScrollY = useTransform(scrollYProgress, [0, 0.85], [0, 46]);
  const portraitScrollOpacity = useTransform(scrollYProgress, [0, 0.72, 1], [1, 0.84, 0.28]);
  const auraScrollOpacity = useTransform(scrollYProgress, [0, 0.8], [0.95, 0.08]);
  const auraScrollScale = useTransform(scrollYProgress, [0, 0.85], [1, 0.85]);
  const panelsScrollY = useTransform(scrollYProgress, [0, 0.85], [0, 26]);
  const panelsScrollOpacity = useTransform(scrollYProgress, [0, 0.82], [1, 0.22]);

  const handlePointerMove = (event) => {
    if (!interactive3D) return;
    const bounds = sectionRef.current?.getBoundingClientRect();
    if (!bounds) return;
    pointerX.set(((event.clientX - bounds.left) / bounds.width - 0.5) * 2);
    pointerY.set(((event.clientY - bounds.top) / bounds.height - 0.5) * 2);
  };

  const resetPointer = () => {
    pointerX.set(0);
    pointerY.set(0);
  };

  return (
    <section
      id="home"
      ref={sectionRef}
      className="hero-section section-shell"
      onMouseMove={handlePointerMove}
      onMouseLeave={resetPointer}
    >
      <div className="hero-grid-glow" aria-hidden="true" />
      <div className="hero-copy">
        <motion.div
          className="eyebrow hero-eyebrow"
          initial={{ opacity: 0, x: -18 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.72, delay: 0.15 }}
        >
          <span className="eyebrow-dot" /> {site.eyebrow}
        </motion.div>

        <motion.h1
          className="hero-title metallic-text"
          initial={{ opacity: 0, y: 36, filter: 'blur(12px)' }}
          animate={{ opacity: 1, y: 0, filter: 'blur(0px)', transitionEnd: { filter: 'none' } }}
          transition={{ duration: 1.05, delay: 0.27, ease: [0.22, 1, 0.36, 1] }}
        >
          {site.name}
          <span className="hero-title-period">.</span>
        </motion.h1>

        <motion.p
          className="hero-role"
          initial={{ opacity: 0, y: 18 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.75, delay: 0.48 }}
        >
          <span /> {site.role}
        </motion.p>

        <motion.p
          className="hero-description"
          initial={{ opacity: 0, y: 18 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.75, delay: 0.58 }}
        >
          {site.intro}
        </motion.p>

        <motion.div
          className="hero-actions"
          initial={{ opacity: 0, y: 18 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.75, delay: 0.7 }}
        >
          <Magnetic>
            <a className="button button-glass" href="#projects">
              EXPLORE MY WORK <ArrowUpRight size={15} />
            </a>
          </Magnetic>
          <Magnetic>
            <a className="button button-ghost" href="#contact">
              GET IN TOUCH <MoveDownRight size={15} />
            </a>
          </Magnetic>
        </motion.div>

        <motion.div
          className="hero-scroll-hint"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 1.25, duration: 0.8 }}
        >
          <span className="scroll-line" />
          <span>SCROLL TO EXPLORE</span>
          <ArrowDown size={13} />
        </motion.div>
      </div>

      <motion.div
        className="hero-visual"
        style={interactive3D ? { rotateX, rotateY } : undefined}
        initial={{ opacity: 0, scale: 0.9, x: 28, filter: 'blur(12px)' }}
        animate={{ opacity: 1, scale: 1, x: 0, filter: 'blur(0px)', transitionEnd: { filter: 'none' } }}
        transition={{ duration: 1.2, delay: 0.32, ease: [0.16, 1, 0.3, 1] }}
      >
        {/* Layer 3: Angular Transparent Glass Panels & Orbits */}
        <motion.div
          className="hero-panels-layer"
          aria-hidden="true"
          style={
            interactive3D
              ? { y: panelsScrollY, opacity: panelsScrollOpacity }
              : undefined
          }
        >
          <motion.div
            className="visual-panel visual-panel-back"
            style={interactive3D ? { x: panelBackX, y: panelBackY } : undefined}
          >
            <span className="visual-panel-reflection" />
          </motion.div>
          <motion.div
            className="visual-panel visual-panel-front"
            style={interactive3D ? { x: panelFrontX, y: panelFrontY } : undefined}
          >
            <span className="visual-panel-reflection" />
          </motion.div>
          <div className="visual-orbit orbit-one" />
          <div className="visual-orbit orbit-two" />
        </motion.div>

        {/* Layer 2: Animated Red Volumetric Aura */}
        <motion.div
          className="hero-aura-layer"
          aria-hidden="true"
          style={
            interactive3D
              ? { x: auraX, y: auraY, opacity: auraScrollOpacity, scale: auraScrollScale }
              : undefined
          }
        >
          <div className="hero-volumetric-aura" />
          <img
            className="hero-aura"
            src="/images/hero-aura.webp"
            alt=""
            draggable="false"
            fetchPriority="high"
            decoding="async"
          />
        </motion.div>

        {/* Layer 4: Foreground 3D Floating Portrait with Rim & Key Lighting */}
        <motion.div
          className="hero-portrait-stage"
          style={
            interactive3D
              ? {
                  scale: portraitScrollScale,
                  y: portraitScrollY,
                  opacity: portraitScrollOpacity,
                }
              : undefined
          }
        >
          <div className="hero-rim-light" aria-hidden="true" />
          <motion.div
            className="hero-portrait-float"
            animate={
              interactive3D
                ? { y: [-6, 6, -6] }
                : undefined
            }
            transition={
              interactive3D
                ? { duration: 6.2, repeat: Infinity, ease: 'easeInOut' }
                : undefined
            }
          >
            <motion.div
              className="hero-portrait-wrap"
              style={
                interactive3D
                  ? {
                      x: portraitX,
                      y: portraitY,
                      rotateX: portraitRotateX,
                      rotateY: portraitRotateY,
                    }
                  : undefined
              }
            >
              <div className="hero-portrait-shadow" aria-hidden="true" />
              <div className="hero-face-keylight" aria-hidden="true" />
              <img
                className="hero-portrait"
                src="/images/hero-portrait-cutout.png"
                alt="Jeevan K R — AIML Engineer and Full-Stack Developer portrait"
                fetchPriority="high"
                decoding="async"
                draggable="false"
              />
              <div className="hero-blazer-reflection" aria-hidden="true" />
            </motion.div>
          </motion.div>
        </motion.div>

        <div className="visual-index">FIG. 01 <span>—</span> THE BUILDER</div>
        <div className="visual-corner-mark" aria-hidden="true">+</div>
      </motion.div>

      <div className="hero-bottom-meta" aria-hidden="true">
        <span>AIML / CREATIVE / TECHNICAL</span>
        <span>BASED IN INDIA <i>●</i></span>
      </div>
    </section>
  );
}

import { lazy, Suspense, useCallback, useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import Loader from './components/Loader';
import Navbar from './components/Navbar';
import Hero from './components/Hero';
import StatsBar from './components/StatsBar';
import ProjectsSection from './components/ProjectsSection';
import AboutSection from './components/AboutSection';
import ServicesSection from './components/ServicesSection';
import SkillsSection from './components/SkillsSection';
import ContactSection from './components/ContactSection';
import Footer from './components/Footer';
import SmoothScroll from './components/SmoothScroll';
import CustomCursor from './components/CustomCursor';
import ScrollStage3D from './components/ScrollStage3D';

const ParticleField = lazy(() => import('./components/ParticleField'));

export default function App() {
  const [isLoaded, setIsLoaded] = useState(false);
  const finishLoading = useCallback(() => setIsLoaded(true), []);

  return (
    <div className="app-root">
      <a className="skip-link" href="#main-content">
        Skip to main content
      </a>

      <div className="ambient-background" aria-hidden="true">
        <div className="ambient-glow ambient-glow-one" />
        <div className="ambient-glow ambient-glow-two" />
        <div className="ambient-grain" />
      </div>

      <Suspense fallback={<div className="particle-fallback" aria-hidden="true" />}>
        <ParticleField />
      </Suspense>

      <SmoothScroll active={isLoaded} />
      <CustomCursor />

      <AnimatePresence mode="wait">
        {!isLoaded && <Loader key="loader" onComplete={finishLoading} />}
      </AnimatePresence>

      {isLoaded && (
        <motion.main
          id="main-content"
          className="site-main"
          initial={{ opacity: 0, scale: 1.025, filter: 'blur(8px)' }}
          animate={{ opacity: 1, scale: 1, filter: 'blur(0px)', transitionEnd: { filter: 'none' } }}
          transition={{ duration: 0.9, ease: [0.22, 1, 0.36, 1] }}
        >
          <Navbar />
          <Hero />
          <ScrollStage3D>
            <StatsBar />
          </ScrollStage3D>
          <ScrollStage3D>
            <ProjectsSection />
          </ScrollStage3D>
          <ScrollStage3D>
            <AboutSection />
          </ScrollStage3D>
          <ScrollStage3D>
            <ServicesSection />
          </ScrollStage3D>
          <ScrollStage3D>
            <SkillsSection />
          </ScrollStage3D>
          <ScrollStage3D>
            <ContactSection />
          </ScrollStage3D>
          <Footer />
        </motion.main>
      )}
    </div>
  );
}

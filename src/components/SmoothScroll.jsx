import { useEffect } from 'react';
import Lenis from 'lenis';
import 'lenis/dist/lenis.css';
import { cancelFrame, frame, useReducedMotion } from 'framer-motion';

/**
 * Integrates Lenis smooth scrolling synchronized with Framer Motion's frame loop,
 * anchor links, and modal/menu scroll-lock awareness.
 */
export default function SmoothScroll({ active }) {
  const reduceMotion = useReducedMotion();

  useEffect(() => {
    if (!active || reduceMotion) return undefined;

    const lenis = new Lenis({
      lerp: 0.095,
      smoothWheel: true,
      wheelMultiplier: 0.95,
      touchMultiplier: 1.5,
    });

    const syncScrollState = () => {
      const locked =
        document.body.classList.contains('modal-open') ||
        document.body.classList.contains('menu-open');
      if (locked) {
        lenis.stop();
      } else {
        lenis.start();
      }
    };

    syncScrollState();

    const bodyObserver = new MutationObserver(syncScrollState);
    bodyObserver.observe(document.body, { attributes: true, attributeFilter: ['class'] });

    const update = (data) => {
      lenis.raf(data.timestamp);
    };
    frame.update(update, true);

    const handleAnchorClick = (event) => {
      const anchor = event.target?.closest?.('a[href^="#"]');
      if (!anchor) return;

      const href = anchor.getAttribute('href');
      if (!href || href === '#') return;

      const target = document.querySelector(href);
      if (!target) return;

      event.preventDefault();
      lenis.start();
      lenis.scrollTo(href === '#home' ? 0 : target, {
        offset: href === '#home' ? 0 : -12,
        duration: 1.15,
      });

      if (window.location.hash !== href) {
        window.history.pushState(null, '', href);
      }
    };

    document.addEventListener('click', handleAnchorClick);

    return () => {
      document.removeEventListener('click', handleAnchorClick);
      bodyObserver.disconnect();
      cancelFrame(update);
      lenis.destroy();
    };
  }, [active, reduceMotion]);

  return null;
}

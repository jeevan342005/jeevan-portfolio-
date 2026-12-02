import { useEffect, useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { ArrowUpRight, Menu, X } from 'lucide-react';
import { navigation, site } from '../data/site';
import Magnetic from './Magnetic';

export default function Navbar() {
  const [menuOpen, setMenuOpen] = useState(false);
  const [active, setActive] = useState('#home');

  useEffect(() => {
    const sections = ['home', 'projects', 'about', 'services', 'skills', 'contact']
      .map((id) => document.getElementById(id))
      .filter(Boolean);

    if (!('IntersectionObserver' in window)) return undefined;

    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            const nextId = `#${entry.target.id}`;
            setActive((prev) => (prev === nextId ? prev : nextId));
          }
        });
      },
      { rootMargin: '-38% 0px -48% 0px', threshold: 0 },
    );

    sections.forEach((section) => observer.observe(section));
    return () => observer.disconnect();
  }, []);

  useEffect(() => {
    document.body.classList.toggle('menu-open', menuOpen);
    return () => document.body.classList.remove('menu-open');
  }, [menuOpen]);

  useEffect(() => {
    if (!menuOpen) return undefined;

    const handleKeyDown = (event) => {
      if (event.key === 'Escape') setMenuOpen(false);
    };
    const desktopQuery = window.matchMedia('(min-width: 761px)');
    const handleViewportChange = (event) => {
      if (event.matches) setMenuOpen(false);
    };

    window.addEventListener('keydown', handleKeyDown);
    desktopQuery.addEventListener?.('change', handleViewportChange);

    return () => {
      window.removeEventListener('keydown', handleKeyDown);
      desktopQuery.removeEventListener?.('change', handleViewportChange);
    };
  }, [menuOpen]);

  const closeMenu = () => setMenuOpen(false);

  return (
    <>
      <motion.header
        className="site-header"
        initial={{ y: -34, opacity: 0 }}
        animate={{ y: 0, opacity: 1 }}
        transition={{ duration: 0.8, delay: 0.12, ease: [0.22, 1, 0.36, 1] }}
      >
        <nav className="nav-shell" aria-label="Main navigation">
          <a className="brand-mark" href="#home" onClick={closeMenu} aria-label={`${site.name}, home`}>
            <span>{site.name.slice(0, 1)}</span>{site.name.slice(1)}<i>.</i>
          </a>

          <div className="nav-links">
            {navigation.map((item) => (
              <a
                href={item.href}
                key={item.label}
                className={active === item.href ? 'nav-link active' : 'nav-link'}
              >
                {item.label}
              </a>
            ))}
          </div>

          <Magnetic>
            <a className="nav-cta" href="#contact">
              LET&apos;S TALK <ArrowUpRight size={14} strokeWidth={2.2} />
            </a>
          </Magnetic>

          <button
            className="mobile-menu-toggle"
            type="button"
            aria-label={menuOpen ? 'Close navigation menu' : 'Open navigation menu'}
            aria-expanded={menuOpen}
            onClick={() => setMenuOpen((open) => !open)}
          >
            {menuOpen ? <X size={21} /> : <Menu size={21} />}
          </button>
        </nav>
      </motion.header>

      <AnimatePresence>
        {menuOpen && (
          <motion.div
            className="mobile-menu-overlay"
            data-lenis-prevent
            initial={{ opacity: 0, clipPath: 'inset(0 0 100% 0)' }}
            animate={{ opacity: 1, clipPath: 'inset(0 0 0% 0)' }}
            exit={{ opacity: 0, clipPath: 'inset(0 0 100% 0)' }}
            transition={{ duration: 0.48, ease: [0.76, 0, 0.24, 1] }}
          >
            <div className="mobile-menu-inner">
              <span className="mobile-menu-label">NAVIGATE / 01—05</span>
              {navigation.map((item, index) => (
                <motion.a
                  href={item.href}
                  key={item.label}
                  onClick={closeMenu}
                  initial={{ y: 25, opacity: 0 }}
                  animate={{ y: 0, opacity: 1 }}
                  transition={{ delay: 0.08 + index * 0.065 }}
                >
                  <span className="mobile-menu-index">0{index + 1}</span>
                  {item.label}
                  <ArrowUpRight size={18} />
                </motion.a>
              ))}
              <a className="mobile-menu-contact" href="#contact" onClick={closeMenu}>
                START A PROJECT <ArrowUpRight size={16} />
              </a>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}

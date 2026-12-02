# Jeevan K R — Premium Glass Portfolio (Phase 1)

A responsive React + Vite portfolio starter with a dark cinematic background, crimson glow, glass navbar, animated intro loader, Three.js particle field, and a layered hero visual.

## Phase 1 includes

- Vite + React project setup
- Tailwind CSS configuration and shared design tokens
- Full-screen animated percentage loader
- Floating glass navigation with active-link detection and mobile overlay menu
- Responsive hero section with Framer Motion entrance effects and mouse-parallax tilt
- Independent aura and portrait layers
- Three.js particle field via React Three Fiber, with a reduced-motion fallback
- Placeholder images under `public/images/`

## Requirements

- Node.js 20.19+ or 22.12+
- npm 10+

## Run locally

```bash
npm install
npm run dev
```

Open the local URL printed by Vite (normally `http://localhost:5173`).

Create a production build:

```bash
npm run build
npm run preview
```

## Replace the image placeholders

Keep these exact filenames so no component changes are needed:

- `public/images/hero-portrait.png` — transparent cut-out portrait, preferably 1200px or taller.
- `public/images/hero-aura.webp` — transparent red aura/smoke layer, preferably 1400px square or larger.
- `public/images/about-fullbody.png` — transparent full-body portrait for the About section (used in Phase 3).

The portrait and aura are separate DOM layers. The aura can animate independently while the portrait receives its own parallax transform.

## Update the portfolio content

Phase 1 text is centralized in `src/data/site.js`. Update the name, role, intro and tagline there. Contact links and the remaining portfolio content will be added in later phases.

## Folder structure

```text
jeevan-portfolio/
├── public/
│   ├── favicon.svg
│   └── images/
│       ├── about-fullbody.png
│       ├── hero-aura.webp
│       └── hero-portrait.png
├── src/
│   ├── components/
│   │   ├── Hero.jsx
│   │   ├── Loader.jsx
│   │   ├── Navbar.jsx
│   │   └── ParticleField.jsx
│   ├── data/
│   │   └── site.js
│   ├── App.jsx
│   ├── index.css
│   └── main.jsx
├── index.html
├── package.json
├── postcss.config.js
├── tailwind.config.js
└── vite.config.js
```

## Next phase

Phase 2 adds the animated stats strip, featured projects grid, cursor-aware 3D card hover, and project detail modal.

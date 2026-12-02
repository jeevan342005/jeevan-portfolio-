// Centralized content configuration for Services & Pricing (Phase 3).
export const servicesMeta = {
  eyebrow: 'WHAT I DO',
  title: 'SERVICES & PRICING',
  subtitle: 'End-to-end engineering across web platforms, intelligent AI workflows, APIs, and interactive 3D experiences.',
  footnote: 'Final pricing depends on scope, complexity and timeline.',
};

export const services = [
  {
    id: 'full-stack-web',
    index: '01',
    title: 'Full-Stack Web Applications',
    priceRange: '₹8,000–₹25,000',
    badge: 'MOST POPULAR',
    description:
      'Complete production-ready web applications engineered with responsive frontends, secure backend logic, authentication, and structured databases tailored to your workflow.',
    deliverables: [
      'Responsive React UI architecture with modular reusable components',
      'REST API backend, authentication, and role-based access control',
      'Database schema design, persistence, and deployment setup',
      'Performance optimization and cross-device testing',
    ],
    technologies: ['React', 'Python', 'FastAPI', 'PostgreSQL', 'SQLite', 'Tailwind CSS'],
  },
  {
    id: 'ai-powered-apps',
    index: '02',
    title: 'AI-Powered Apps & Automation',
    priceRange: '₹10,000–₹35,000',
    description:
      'Intelligent applications, NLP assistants, predictive ML pipelines, and guarded agent workflows built to automate complex tasks and extract actionable insights.',
    deliverables: [
      'Custom LLM / NLP document analysis or AI assistant integration',
      'Machine learning inference endpoints with clean evaluation metrics',
      'Prompt-safety, input validation, and structured output guardrails',
      'Interactive frontend interface for real-time AI workflows',
    ],
    technologies: ['Python', 'Machine Learning', 'FastAPI', 'NLP', 'React', 'Docker'],
  },
  {
    id: 'backend-apis-databases',
    index: '03',
    title: 'Backend APIs & Databases',
    priceRange: '₹5,000–₹15,000',
    description:
      'Fast, maintainable server-side APIs and normalized database architectures engineered for reliability, clean documentation, and smooth client integration.',
    deliverables: [
      'Structured FastAPI / Flask RESTful service architecture',
      'Normalized PostgreSQL or SQLite schema with indexing & queries',
      'Input validation, error handling, and interactive OpenAPI docs',
      'Containerized environment setup with Docker & Git workflow',
    ],
    technologies: ['Python', 'FastAPI', 'Flask', 'PostgreSQL', 'SQLite', 'Docker'],
  },
  {
    id: 'business-websites',
    index: '04',
    title: 'Business Websites & Landing Pages',
    priceRange: '₹4,000–₹12,000',
    description:
      'High-converting brand websites and product landing pages crafted with modern typography, glassmorphism visuals, SEO foundations, and mobile-first responsiveness.',
    deliverables: [
      'Custom responsive design system aligned with brand identity',
      'Smooth scroll choreography and micro-interactions',
      'SEO metadata, Open Graph setup, and fast bundle optimization',
      'Contact capture integration and deployment readiness',
    ],
    technologies: ['React', 'Vite', 'Tailwind CSS', 'Framer Motion'],
  },
  {
    id: 'interactive-3d-web',
    index: '05',
    title: 'Interactive 3D Web Experiences',
    priceRange: '₹8,000–₹30,000',
    description:
      'Immersive WebGL scenes, particle atmospheres, and interactive 3D showcases engineered for smooth 60 FPS frame rates and accessible reduced-motion fallbacks.',
    deliverables: [
      'Custom Three.js / React Three Fiber 3D scenes or particle fields',
      'Cursor-reactive 3D perspective layers and motion choreography',
      'GPU-friendly asset sizing and mobile DPR optimization',
      'Accessible fallbacks for reduced-motion and non-WebGL devices',
    ],
    technologies: ['Three.js', 'React', 'Framer Motion', 'Vite', 'Tailwind CSS'],
  },
];

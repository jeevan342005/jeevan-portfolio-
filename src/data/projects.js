// Featured projects data for Phase 2.
// Replace githubUrl and liveUrl with real URLs when available; empty strings render labelled placeholders.
export const projects = [
  {
    id: 'hydrosense',
    index: '01',
    category: 'IOT & TELEMETRY',
    visualType: 'hydrosense',
    name: 'HydroSense',
    shortDescription:
      'Smart Sewage Treatment Monitoring System with real-time water-quality monitoring and alert management.',
    fullDescription:
      'HydroSense is a full-stack smart sewage treatment monitoring platform built to track live water-quality telemetry across treatment stages, surface operational anomalies early, and streamline alert triage for plant operators.',
    problem:
      'Conventional sewage treatment monitoring relies on delayed manual sampling and fragmented logs, making it difficult to detect sudden pH, turbidity, dissolved oxygen, or flow-rate deviations before compliance thresholds are breached.',
    solution:
      'Engineered a centralized React and Flask monitoring system backed by SQLite telemetry storage and interactive Recharts visualizations, enabling continuous metric tracking and automated threshold-based alert management.',
    features: [
      'Real-time water-quality telemetry visualization with interactive Recharts trends',
      'Automated threshold monitoring with severity-tagged alert management',
      'Historical treatment stage logs persisted in SQLite for compliance review',
      'Clean operator dashboard built for rapid anomaly inspection',
    ],
    technologies: ['React', 'Flask', 'Python', 'SQLite', 'Recharts'],
    githubUrl: '',
    liveUrl: 'https://hydrosense-sentinel.vercel.app/',
  },
  {
    id: 'agentshield',
    index: '02',
    category: 'AI SECURITY',
    visualType: 'agentshield',
    name: 'AgentShield',
    shortDescription:
      'AI Agent Security Platform focusing on prompt injection protection, data provenance, taint tracking and controlled authorization.',
    fullDescription:
      'AgentShield is a defense-in-depth security layer for autonomous AI agents that monitors untrusted inputs, enforces data provenance and taint propagation rules, detects PII via Presidio, and gates privileged tool calls.',
    problem:
      'Modern LLM agents interacting with external content and APIs face critical risks from indirect prompt injections, untrusted data tainting downstream tool inputs, and sensitive data exfiltration.',
    solution:
      'Built a FastAPI security gateway paired with a React control plane and SQLite audit store that tracks data lineage per message/tool hop, screens PII with Microsoft Presidio, and enforces policy-controlled authorization.',
    features: [
      'Prompt injection detection and boundary screening for untrusted inputs',
      'End-to-end data provenance and taint tracking across agent workflows',
      'Controlled authorization policies gating sensitive tool executions',
      'PII detection & redaction pipeline powered by Presidio with SQLite audit logs',
    ],
    technologies: ['Python', 'FastAPI', 'React', 'SQLite', 'Presidio'],
    githubUrl: '',
    liveUrl: '',
  },
  {
    id: 'safepay-sentinel',
    index: '03',
    category: 'GRAPH FRAUD AI',
    visualType: 'safepay',
    name: 'SafePay Sentinel',
    shortDescription:
      'Real-time graph intelligence for financial fraud detection and suspicious transaction network identification.',
    fullDescription:
      'SafePay Sentinel combines graph analytics and machine learning risk scoring to uncover coordinated fraud rings, mule networks, and anomalous transaction topologies in real time across enterprise financial workloads.',
    problem:
      'Traditional transaction-level rules evaluate payments in isolation, missing multi-hop money laundering loops, shared-entity clusters, and coordinated fraud rings operating across accounts.',
    solution:
      'Developed a real-time graph intelligence pipeline integrating Python machine learning models with graph analytics and IBM Z enterprise architecture to score entity relationships and flag suspicious transaction networks.',
    features: [
      'Real-time transaction graph modeling across accounts, devices, and merchants',
      'Machine learning risk scoring combined with structural graph centrality signals',
      'Automated identification of multi-hop suspicious clusters and fraud rings',
      'High-throughput enterprise architecture aligned with IBM Z workloads',
    ],
    technologies: ['Python', 'Machine Learning', 'Graph Analytics', 'IBM Z'],
    githubUrl: '',
    liveUrl: '',
  },
  {
    id: 'legal-ai-assistant',
    index: '04',
    category: 'LEGAL NLP',
    visualType: 'legalai',
    name: 'Legal AI Assistant',
    shortDescription:
      'AI-powered legal assistance platform designed to simplify legal research and document understanding.',
    fullDescription:
      'Legal AI Assistant is an intelligent NLP-driven workspace that accelerates legal research and breaks down complex contracts, clauses, and case documents into structured, understandable insights.',
    problem:
      'Reviewing dense legal agreements and conducting case research requires hours of manual reading, increasing the chance of overlooking buried obligations, exceptions, or cross-referenced clauses.',
    solution:
      'Implemented a Python and FastAPI NLP backend that parses legal documents, extracts key entities and clauses, and delivers concise, context-grounded summaries and research answers.',
    features: [
      'Automated legal document parsing and key clause extraction',
      'Plain-language summarization for dense contracts and filings',
      'NLP-powered semantic querying for faster legal research workflows',
      'Modular FastAPI service architecture for low-latency document analysis',
    ],
    technologies: ['Python', 'AI', 'NLP', 'FastAPI'],
    githubUrl: '',
    liveUrl: '',
  },
  {
    id: 'personal-portfolio',
    index: '05',
    category: 'CREATIVE WEB',
    visualType: 'portfolio',
    name: 'Personal Portfolio',
    shortDescription:
      'An immersive portfolio showcasing my technical projects and development skills.',
    fullDescription:
      'A custom-engineered personal portfolio pairing a dark cinematic crimson-glow aesthetic with a WebGL Three.js particle atmosphere, glassmorphic UI components, and hardware-accelerated Framer Motion interactions.',
    problem:
      'Generic portfolio templates fail to reflect both full-stack engineering rigor and creative front-end execution across desktop, tablet, and mobile devices.',
    solution:
      'Built a modular React and Vite architecture using Tailwind CSS design tokens, React Three Fiber particle rendering, 3D cursor-reactive cards, and accessible reduced-motion fallbacks.',
    features: [
      'Interactive Three.js WebGL particle field with reduced-motion fallback',
      'Choreographed Framer Motion intro loader, scroll counters, and 3D tilt cards',
      'Glassmorphism design system with crimson & magenta ambient lighting',
      'Responsive layout engineered across desktop, tablet, and mobile viewports',
    ],
    technologies: ['React', 'Vite', 'Tailwind CSS', 'Three.js', 'Framer Motion'],
    githubUrl: 'https://github.com/jeevan342005/jeevan-portfolio-',
    liveUrl: 'https://jeevan-portfolio-sage.vercel.app/',
  },
];

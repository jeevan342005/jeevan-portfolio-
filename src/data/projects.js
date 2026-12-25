// Featured projects data for Phase 2.
// Replace githubUrl and liveUrl with real URLs when available; empty strings render labelled placeholders.
export const projects = [
  {
    id: 'hydrosense',
    index: '01',
    category: 'AIoT & SMART MONITORING',
    visualType: 'hydrosense',
    name: 'HydroSense Sentinel',
    shortDescription:
      'AIoT wastewater monitoring platform combining ESP32 sensor telemetry, a real-time React dashboard, automated alerts, sensor-health assessment, analytics and offline ML benchmarking.',
    fullDescription:
      'HydroSense Sentinel is a full-stack AIoT-based wastewater monitoring and sensor health assessment platform combining an interactive 7-module operator dashboard, authenticated ESP32 DevKit V1 hardware telemetry, deterministic sensor-health assessment, historical analytics and offline machine-learning benchmarking.',
    problem:
      'Monitoring wastewater quality continuously is difficult with manual sampling, fragmented logs, unreliable or uncalibrated analog sensors, and delayed fault detection that masks true water-quality shifts behind hardware errors.',
    solution:
      'Built an end-to-end architecture: ESP32 sensor node → Authenticated HTTP/JSON telemetry (POST /api/hardware/ingest) → Flask backend → SQLite database → React monitoring dashboard. Historical UCI ML benchmarking runs on a separate offline analysis path, with simulated, replay and ESP32 hardware streams cleanly isolated.',
    dashboardModules: [
      {
        code: '01',
        name: 'Overview',
        purpose: 'Wastewater observability summary, active source mode and system health status.',
      },
      {
        code: '02',
        name: 'Live Monitoring',
        purpose: 'Real-time ESP32 and simulator channels showing raw ADC, GPIO voltage and validity.',
      },
      {
        code: '03',
        name: 'Analytics',
        purpose: 'Interactive Recharts time-series trends across TDS, turbidity, MQ-135 and DS18B20.',
      },
      {
        code: '04',
        name: 'Alerts',
        purpose: 'Severity-based water-quality alerts separated from deterministic sensor-health faults.',
      },
      {
        code: '05',
        name: 'Thresholds',
        purpose: 'Configurable monitoring thresholds, calibration profiles and signal diagnostic rules.',
      },
      {
        code: '06',
        name: 'Reports',
        purpose: 'Historical reading archive (Reports & Archive) with hardware and legacy CSV export.',
      },
      {
        code: '07',
        name: 'ML Benchmark',
        purpose: 'Offline UCI wastewater evaluation comparing Huber regression and Isolation Forest.',
      },
    ],
    technicalPillars: [
      {
        label: 'HARDWARE & SENSOR INTEGRATION',
        text: 'ESP32 DevKit V1 reads DS18B20 waterproof temperature (physically verified), Analog TDS Sensor V1.0, TS-300B turbidity and MQ-135 gas sensors via authenticated HTTP/JSON telemetry. Uncalibrated analog channels preserve raw 12-bit ADC counts and GPIO voltage without fabricating ppm or NTU; no physical pH or dissolved-oxygen sensors are installed, pump control is disabled, and simulated, replay and ESP32 hardware data stay strictly separated.',
      },
      {
        label: 'SENSOR HEALTH & RELIABILITY',
        text: 'Deterministic diagnostics detect invalid readings, ADC near-full-scale saturation, sensor flatlines, missing or disconnected probes, and MQ-135 warm-up state alongside calibration metadata. Fault and recovery events log to SQLite sensor_health_events and remain strictly separate from water-quality threshold alerts.',
      },
      {
        label: 'OFFLINE ML & ANALYTICS',
        text: 'Evaluates the historical 1990–1991 UCI Water Treatment Plant dataset offline using Huber regression benchmarking, Isolation Forest anomaly detection, model error comparison and historical trend charts—kept strictly separate from live ESP32 telemetry rather than running as a live predictive model.',
      },
    ],
    features: [
      'Interactive wastewater monitoring dashboard',
      'ESP32 hardware telemetry ingestion',
      'Simulated and hardware data separation',
      'Historical sensor readings',
      'Interactive analytics and trend charts',
      'Severity-based alerts',
      'Configurable monitoring thresholds',
      'Sensor-health event tracking',
      'Calibration management',
      'CSV historical data export',
      'Offline ML benchmarking',
      'Device authentication and API integration',
    ],
    technologies: [
      'React 19',
      'Vite',
      'Tailwind CSS',
      'Recharts',
      'Python',
      'Flask',
      'SQLite',
      'ESP32',
      'Arduino C++',
      'Machine Learning / scikit-learn',
    ],
    githubUrl: 'https://github.com/jeevan342005/hydrosense-sentinel',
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
    githubUrl: 'https://github.com/surajsrinivas27/SafePay-Sentinel',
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

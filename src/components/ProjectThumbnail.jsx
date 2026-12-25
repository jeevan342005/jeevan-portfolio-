import { useId } from 'react';

/**
 * Unique SVG-and-CSS mini visualizations for each featured project.
 */
export default function ProjectThumbnail({ type, variant = 'card' }) {
  const uid = useId().replace(/:/g, '');
  const className = `project-thumb project-thumb-${type} ${
    variant === 'modal' ? 'project-thumb-modal' : ''
  }`;

  if (type === 'hydrosense') {
    const gradId = `hydro-grad-${uid}`;
    return (
      <div className={className} aria-hidden="true">
        <div className="thumb-grid" />
        <div className="thumb-telemetry-row">
          <span className="thumb-pill">ESP32 NODE</span>
          <span className="thumb-pill">DS18B20 °C</span>
          <span className="thumb-pill thumb-pill-alert">SENSOR HEALTH</span>
        </div>
        <svg className="thumb-svg" viewBox="0 0 320 120" fill="none">
          <defs>
            <linearGradient id={gradId} x1="0" y1="0" x2="0" y2="1">
              <stop offset="0%" stopColor="#ff1f3d" stopOpacity="0.45" />
              <stop offset="100%" stopColor="#ff1f3d" stopOpacity="0" />
            </linearGradient>
          </defs>
          <path
            d="M0 92 C40 88, 62 56, 98 62 C134 68, 156 34, 194 40 C228 45, 252 72, 286 48 L320 38 L320 120 L0 120 Z"
            fill={`url(#${gradId})`}
          />
          <path
            d="M0 92 C40 88, 62 56, 98 62 C134 68, 156 34, 194 40 C228 45, 252 72, 286 48 L320 38"
            stroke="#ff385b"
            strokeWidth="2"
          />
          <path
            d="M0 100 C48 96, 84 82, 124 85 C164 88, 196 64, 240 68 C275 72, 294 58, 320 62"
            stroke="rgba(255, 130, 170, 0.5)"
            strokeWidth="1.4"
            strokeDasharray="4 4"
          />
          <circle cx="98" cy="62" r="3" fill="rgba(255,255,255,0.75)" />
          <circle cx="194" cy="40" r="4.5" fill="#ff1f3d" />
          <circle cx="194" cy="40" r="10" stroke="#ff526b" strokeOpacity="0.45" />
          <circle cx="286" cy="48" r="3" fill="#ff526b" />
        </svg>
        <div className="thumb-telemetry-row thumb-telemetry-bottom">
          <span className="thumb-pill">RAW ADC / V</span>
          <span className="thumb-pill thumb-pill-alert">OFFLINE UCI ML</span>
        </div>
      </div>
    );
  }

  if (type === 'agentshield') {
    const shieldGrad = `shield-grad-${uid}`;
    return (
      <div className={className} aria-hidden="true">
        <div className="thumb-grid" />
        <div className="thumb-scan-beam" />
        <svg className="thumb-svg" viewBox="0 0 320 140" fill="none">
          <defs>
            <linearGradient id={shieldGrad} x1="0" y1="0" x2="1" y2="1">
              <stop offset="0%" stopColor="#ff1f3d" stopOpacity="0.34" />
              <stop offset="100%" stopColor="#a8004b" stopOpacity="0.1" />
            </linearGradient>
          </defs>
          <path
            d="M160 18 L206 34 V68 C206 94 185 113 160 122 C135 113 114 94 114 68 V34 L160 18 Z"
            fill={`url(#${shieldGrad})`}
            stroke="#ff385b"
            strokeWidth="1.6"
          />
          <path
            d="M160 32 L192 44 V67 C192 85 178 99 160 106 C142 99 128 85 128 67 V44 L160 32 Z"
            stroke="rgba(255, 255, 255, 0.25)"
            strokeWidth="1"
            strokeDasharray="3 3"
          />
          <circle cx="52" cy="70" r="5" fill="rgba(255,255,255,0.6)" />
          <circle cx="268" cy="70" r="5" fill="#ff1f3d" />
          <line x1="57" y1="70" x2="114" y2="70" stroke="rgba(255,255,255,0.28)" strokeWidth="1.4" />
          <line x1="206" y1="70" x2="263" y2="70" stroke="#ff385b" strokeWidth="1.4" />
          <path d="M148 70 L157 79 L174 60" stroke="#ffffff" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round" />
        </svg>
        <div className="thumb-telemetry-row thumb-telemetry-bottom">
          <span className="thumb-pill">TAINT GUARD</span>
          <span className="thumb-pill thumb-pill-alert">POLICY OK</span>
        </div>
      </div>
    );
  }

  if (type === 'safepay') {
    return (
      <div className={className} aria-hidden="true">
        <div className="thumb-grid" />
        <svg className="thumb-svg" viewBox="0 0 320 140" fill="none">
          <line x1="68" y1="42" x2="146" y2="54" stroke="rgba(255,255,255,0.18)" strokeWidth="1.3" />
          <line x1="68" y1="42" x2="96" y2="102" stroke="rgba(255,255,255,0.16)" strokeWidth="1.3" />
          <line x1="146" y1="54" x2="218" y2="38" stroke="#ff385b" strokeWidth="1.8" />
          <line x1="218" y1="38" x2="256" y2="88" stroke="#ff385b" strokeWidth="1.8" />
          <line x1="256" y1="88" x2="178" y2="104" stroke="#e11d74" strokeWidth="1.8" />
          <line x1="178" y1="104" x2="146" y2="54" stroke="#ff385b" strokeWidth="1.8" />
          <line x1="96" y1="102" x2="178" y2="104" stroke="rgba(255,255,255,0.18)" strokeWidth="1.3" />

          <circle cx="68" cy="42" r="5" fill="rgba(255,255,255,0.55)" />
          <circle cx="96" cy="102" r="4.5" fill="rgba(255,255,255,0.45)" />
          <circle cx="146" cy="54" r="6" fill="#ff385b" />
          <circle cx="218" cy="38" r="7" fill="#ff1f3d" />
          <circle cx="218" cy="38" r="14" stroke="#ff1f3d" strokeOpacity="0.4" />
          <circle cx="256" cy="88" r="5.5" fill="#ff526b" />
          <circle cx="178" cy="104" r="6" fill="#e11d74" />
        </svg>
        <div className="thumb-telemetry-row thumb-telemetry-bottom">
          <span className="thumb-pill">GRAPH NODES</span>
          <span className="thumb-pill thumb-pill-alert">RING DETECTED</span>
        </div>
      </div>
    );
  }

  if (type === 'legalai') {
    return (
      <div className={className} aria-hidden="true">
        <div className="thumb-grid" />
        <div className="thumb-doc-stack">
          <div className="thumb-doc-back" />
          <div className="thumb-doc-front">
            <span className="doc-line doc-line-short" />
            <span className="doc-line doc-line-highlight" />
            <span className="doc-line" />
            <span className="doc-line doc-line-med" />
            <span className="doc-line doc-line-highlight-soft" />
          </div>
        </div>
        <div className="thumb-telemetry-row thumb-telemetry-bottom">
          <span className="thumb-pill">NLP PARSER</span>
          <span className="thumb-pill thumb-pill-alert">CLAUSE EXTRACTED</span>
        </div>
      </div>
    );
  }

  return (
    <div className={className} aria-hidden="true">
      <div className="thumb-grid" />
      <div className="thumb-orbit-shell">
        <span className="thumb-orbit-ring thumb-orbit-one" />
        <span className="thumb-orbit-ring thumb-orbit-two" />
        <span className="thumb-glass-plane thumb-glass-back" />
        <span className="thumb-glass-plane thumb-glass-front" />
        <span className="thumb-core-dot" />
      </div>
      <div className="thumb-telemetry-row thumb-telemetry-bottom">
        <span className="thumb-pill">WEBGL / R3F</span>
        <span className="thumb-pill thumb-pill-alert">60 FPS MOTION</span>
      </div>
    </div>
  );
}

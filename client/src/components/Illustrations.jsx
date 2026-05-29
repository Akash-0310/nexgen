export function HeroIllustration() {
  return (
    <svg viewBox="0 0 600 500" fill="none" xmlns="http://www.w3.org/2000/svg" className="illustration illustration--hero">
      {/* Main monitor */}
      <rect x="140" y="80" width="320" height="220" rx="16" fill="url(#monitor-grad)" className="float-slow" />
      <rect x="155" y="95" width="290" height="180" rx="8" fill="url(#screen-grad)" />
      {/* Monitor stand */}
      <rect x="260" y="300" width="80" height="30" rx="4" fill="url(#monitor-grad)" />
      <rect x="230" y="325" width="140" height="12" rx="6" fill="url(#monitor-grad)" />
      {/* Code lines on screen */}
      <rect x="175" y="115" width="120" height="8" rx="4" fill="rgba(255,255,255,0.6)" className="pulse-line" />
      <rect x="175" y="133" width="180" height="8" rx="4" fill="rgba(255,255,255,0.3)" className="pulse-line" style={{ animationDelay: '0.2s' }} />
      <rect x="175" y="151" width="90" height="8" rx="4" fill="rgba(96,165,250,0.6)" className="pulse-line" style={{ animationDelay: '0.4s' }} />
      <rect x="175" y="169" width="200" height="8" rx="4" fill="rgba(255,255,255,0.3)" className="pulse-line" style={{ animationDelay: '0.6s' }} />
      <rect x="175" y="187" width="140" height="8" rx="4" fill="rgba(96,165,250,0.4)" className="pulse-line" style={{ animationDelay: '0.8s' }} />
      <rect x="175" y="205" width="160" height="8" rx="4" fill="rgba(255,255,255,0.3)" className="pulse-line" style={{ animationDelay: '1s' }} />
      <rect x="175" y="223" width="100" height="8" rx="4" fill="rgba(255,255,255,0.5)" className="pulse-line" style={{ animationDelay: '1.2s' }} />
      <rect x="175" y="241" width="220" height="8" rx="4" fill="rgba(96,165,250,0.3)" className="pulse-line" style={{ animationDelay: '1.4s' }} />
      {/* Floating elements */}
      <circle cx="520" cy="120" r="35" fill="url(#orb1)" className="float-medium" opacity="0.7" />
      <circle cx="80" cy="200" r="25" fill="url(#orb2)" className="float-fast" opacity="0.6" />
      <rect x="500" y="250" width="60" height="60" rx="14" fill="url(#orb1)" className="float-rotate" opacity="0.5" />
      <rect x="50" y="100" width="40" height="40" rx="10" fill="url(#orb2)" className="float-rotate" opacity="0.4" style={{ animationDelay: '1s' }} />
      {/* Connection dots and lines */}
      <circle cx="520" cy="180" r="5" fill="#60a5fa" className="blink" />
      <circle cx="80" cy="300" r="5" fill="#3b82f6" className="blink" style={{ animationDelay: '0.5s' }} />
      <circle cx="540" cy="320" r="4" fill="#60a5fa" className="blink" style={{ animationDelay: '1s' }} />
      <line x1="520" y1="155" x2="520" y2="175" stroke="#60a5fa" strokeWidth="1.5" opacity="0.4" strokeDasharray="4 4" className="dash-flow" />
      <line x1="80" y1="225" x2="80" y2="295" stroke="#3b82f6" strokeWidth="1.5" opacity="0.4" strokeDasharray="4 4" className="dash-flow" style={{ animationDelay: '0.5s' }} />
      {/* Floating phone */}
      <g className="float-medium" style={{ animationDelay: '0.5s' }}>
        <rect x="490" y="360" width="70" height="110" rx="12" fill="url(#monitor-grad)" />
        <rect x="498" y="372" width="54" height="82" rx="6" fill="url(#screen-grad)" />
        <rect x="510" y="385" width="30" height="5" rx="2.5" fill="rgba(255,255,255,0.5)" />
        <rect x="510" y="395" width="20" height="5" rx="2.5" fill="rgba(96,165,250,0.5)" />
        <rect x="510" y="405" width="25" height="5" rx="2.5" fill="rgba(255,255,255,0.3)" />
      </g>
      {/* Gear icon */}
      <g className="spin-slow" style={{ transformOrigin: '65px 380px' }}>
        <circle cx="65" cy="380" r="22" fill="none" stroke="url(#orb1)" strokeWidth="4" opacity="0.5" />
        <circle cx="65" cy="380" r="10" fill="url(#orb1)" opacity="0.4" />
        <rect x="61" y="354" width="8" height="12" rx="3" fill="url(#orb1)" opacity="0.5" />
        <rect x="61" y="394" width="8" height="12" rx="3" fill="url(#orb1)" opacity="0.5" />
        <rect x="39" y="376" width="12" height="8" rx="3" fill="url(#orb1)" opacity="0.5" />
        <rect x="79" y="376" width="12" height="8" rx="3" fill="url(#orb1)" opacity="0.5" />
      </g>
      <defs>
        <linearGradient id="monitor-grad" x1="0" y1="0" x2="1" y2="1">
          <stop offset="0%" stopColor="#1e40af" />
          <stop offset="100%" stopColor="#3b82f6" />
        </linearGradient>
        <linearGradient id="screen-grad" x1="0" y1="0" x2="1" y2="1">
          <stop offset="0%" stopColor="#0f172a" />
          <stop offset="100%" stopColor="#1e293b" />
        </linearGradient>
        <linearGradient id="orb1" x1="0" y1="0" x2="1" y2="1">
          <stop offset="0%" stopColor="#60a5fa" />
          <stop offset="100%" stopColor="#3b82f6" />
        </linearGradient>
        <linearGradient id="orb2" x1="0" y1="0" x2="1" y2="1">
          <stop offset="0%" stopColor="#3b82f6" />
          <stop offset="100%" stopColor="#1d4ed8" />
        </linearGradient>
      </defs>
    </svg>
  );
}

export function AboutIllustration() {
  return (
    <svg viewBox="0 0 500 400" fill="none" xmlns="http://www.w3.org/2000/svg" className="illustration illustration--about">
      {/* Central team circle */}
      <circle cx="250" cy="200" r="100" fill="url(#about-grad1)" opacity="0.08" className="pulse-ring" />
      <circle cx="250" cy="200" r="70" fill="url(#about-grad1)" opacity="0.12" className="pulse-ring" style={{ animationDelay: '0.5s' }} />
      <circle cx="250" cy="200" r="40" fill="url(#about-grad1)" opacity="0.2" />
      {/* People nodes */}
      <g className="float-slow">
        <circle cx="250" cy="80" r="20" fill="url(#about-grad2)" />
        <circle cx="250" cy="80" r="8" fill="white" opacity="0.5" />
      </g>
      <g className="float-slow" style={{ animationDelay: '0.5s' }}>
        <circle cx="370" cy="150" r="20" fill="url(#about-grad2)" />
        <circle cx="370" cy="150" r="8" fill="white" opacity="0.5" />
      </g>
      <g className="float-slow" style={{ animationDelay: '1s' }}>
        <circle cx="370" cy="270" r="20" fill="url(#about-grad2)" />
        <circle cx="370" cy="270" r="8" fill="white" opacity="0.5" />
      </g>
      <g className="float-slow" style={{ animationDelay: '1.5s' }}>
        <circle cx="250" cy="330" r="20" fill="url(#about-grad2)" />
        <circle cx="250" cy="330" r="8" fill="white" opacity="0.5" />
      </g>
      <g className="float-slow" style={{ animationDelay: '2s' }}>
        <circle cx="130" cy="270" r="20" fill="url(#about-grad2)" />
        <circle cx="130" cy="270" r="8" fill="white" opacity="0.5" />
      </g>
      <g className="float-slow" style={{ animationDelay: '2.5s' }}>
        <circle cx="130" cy="150" r="20" fill="url(#about-grad2)" />
        <circle cx="130" cy="150" r="8" fill="white" opacity="0.5" />
      </g>
      {/* Connection lines */}
      <line x1="250" y1="100" x2="250" y2="160" stroke="#3b82f6" strokeWidth="2" opacity="0.3" strokeDasharray="6 4" className="dash-flow" />
      <line x1="355" y1="160" x2="290" y2="185" stroke="#3b82f6" strokeWidth="2" opacity="0.3" strokeDasharray="6 4" className="dash-flow" style={{ animationDelay: '0.3s' }} />
      <line x1="355" y1="262" x2="290" y2="220" stroke="#3b82f6" strokeWidth="2" opacity="0.3" strokeDasharray="6 4" className="dash-flow" style={{ animationDelay: '0.6s' }} />
      <line x1="250" y1="310" x2="250" y2="240" stroke="#3b82f6" strokeWidth="2" opacity="0.3" strokeDasharray="6 4" className="dash-flow" style={{ animationDelay: '0.9s' }} />
      <line x1="145" y1="262" x2="215" y2="220" stroke="#3b82f6" strokeWidth="2" opacity="0.3" strokeDasharray="6 4" className="dash-flow" style={{ animationDelay: '1.2s' }} />
      <line x1="145" y1="160" x2="215" y2="185" stroke="#3b82f6" strokeWidth="2" opacity="0.3" strokeDasharray="6 4" className="dash-flow" style={{ animationDelay: '1.5s' }} />
      {/* Central icon */}
      <path d="M240 195 L250 185 L260 195 L255 195 L255 210 L245 210 L245 195 Z" fill="white" opacity="0.6" />
      <defs>
        <linearGradient id="about-grad1" x1="0" y1="0" x2="1" y2="1">
          <stop offset="0%" stopColor="#3b82f6" />
          <stop offset="100%" stopColor="#1d4ed8" />
        </linearGradient>
        <linearGradient id="about-grad2" x1="0" y1="0" x2="1" y2="1">
          <stop offset="0%" stopColor="#60a5fa" />
          <stop offset="100%" stopColor="#2563eb" />
        </linearGradient>
      </defs>
    </svg>
  );
}

export function ContactIllustration() {
  return (
    <svg viewBox="0 0 400 350" fill="none" xmlns="http://www.w3.org/2000/svg" className="illustration illustration--contact">
      {/* Envelope */}
      <g className="float-slow">
        <rect x="80" y="100" width="240" height="160" rx="16" fill="url(#contact-grad1)" />
        <path d="M80 116 L200 200 L320 116" stroke="white" strokeWidth="3" fill="none" opacity="0.4" />
        <path d="M80 260 L160 200" stroke="white" strokeWidth="2" fill="none" opacity="0.2" />
        <path d="M320 260 L240 200" stroke="white" strokeWidth="2" fill="none" opacity="0.2" />
        {/* Letter lines */}
        <rect x="140" y="170" width="120" height="6" rx="3" fill="white" opacity="0.2" />
        <rect x="150" y="185" width="100" height="6" rx="3" fill="white" opacity="0.15" />
        <rect x="160" y="200" width="80" height="6" rx="3" fill="white" opacity="0.1" />
      </g>
      {/* Floating notification badges */}
      <g className="float-fast">
        <circle cx="330" cy="100" r="18" fill="#3b82f6" />
        <text x="330" y="105" textAnchor="middle" fill="white" fontSize="14" fontWeight="bold">1</text>
      </g>
      {/* Paper plane */}
      <g className="fly-across">
        <path d="M40 60 L70 72 L55 78 L52 95 L45 78 L30 72 Z" fill="url(#contact-grad2)" opacity="0.7" />
      </g>
      {/* Signal waves */}
      <path d="M340 280 Q360 260 380 280" stroke="#60a5fa" strokeWidth="2" fill="none" opacity="0.3" className="signal" />
      <path d="M335 290 Q360 265 385 290" stroke="#60a5fa" strokeWidth="2" fill="none" opacity="0.2" className="signal" style={{ animationDelay: '0.3s' }} />
      <path d="M330 300 Q360 270 390 300" stroke="#60a5fa" strokeWidth="2" fill="none" opacity="0.1" className="signal" style={{ animationDelay: '0.6s' }} />
      {/* Chat bubbles */}
      <g className="float-medium" style={{ animationDelay: '0.3s' }}>
        <rect x="30" y="240" width="100" height="50" rx="12" fill="url(#contact-grad2)" opacity="0.6" />
        <rect x="45" y="255" width="50" height="5" rx="2.5" fill="white" opacity="0.5" />
        <rect x="45" y="265" width="35" height="5" rx="2.5" fill="white" opacity="0.3" />
        <polygon points="50,290 70,290 55,305" fill="url(#contact-grad2)" opacity="0.6" />
      </g>
      <defs>
        <linearGradient id="contact-grad1" x1="0" y1="0" x2="1" y2="1">
          <stop offset="0%" stopColor="#1e40af" />
          <stop offset="100%" stopColor="#3b82f6" />
        </linearGradient>
        <linearGradient id="contact-grad2" x1="0" y1="0" x2="1" y2="1">
          <stop offset="0%" stopColor="#60a5fa" />
          <stop offset="100%" stopColor="#3b82f6" />
        </linearGradient>
      </defs>
    </svg>
  );
}

export function FAQIllustration() {
  return (
    <svg viewBox="0 0 400 350" fill="none" xmlns="http://www.w3.org/2000/svg" className="illustration illustration--faq">
      {/* Big question mark */}
      <g className="float-slow">
        <circle cx="200" cy="175" r="90" fill="url(#faq-grad1)" opacity="0.08" className="pulse-ring" />
        <text x="200" y="210" textAnchor="middle" fill="url(#faq-grad2)" fontSize="120" fontWeight="800" opacity="0.15" className="pulse-ring" style={{ animationDelay: '1s' }}>?</text>
      </g>
      {/* Floating question bubbles */}
      <g className="float-fast">
        <circle cx="80" cy="100" r="28" fill="url(#faq-grad2)" opacity="0.5" />
        <text x="80" y="108" textAnchor="middle" fill="white" fontSize="24" fontWeight="bold">?</text>
      </g>
      <g className="float-medium" style={{ animationDelay: '0.5s' }}>
        <circle cx="340" cy="130" r="22" fill="url(#faq-grad2)" opacity="0.4" />
        <text x="340" y="137" textAnchor="middle" fill="white" fontSize="20" fontWeight="bold">?</text>
      </g>
      <g className="float-fast" style={{ animationDelay: '1s' }}>
        <circle cx="320" cy="280" r="18" fill="url(#faq-grad2)" opacity="0.35" />
        <text x="320" y="286" textAnchor="middle" fill="white" fontSize="16" fontWeight="bold">?</text>
      </g>
      <g className="float-medium" style={{ animationDelay: '1.5s' }}>
        <circle cx="70" cy="260" r="15" fill="url(#faq-grad2)" opacity="0.3" />
        <text x="70" y="265" textAnchor="middle" fill="white" fontSize="14" fontWeight="bold">?</text>
      </g>
      {/* Lightbulb (answer) */}
      <g className="float-slow" style={{ animationDelay: '0.8s' }}>
        <ellipse cx="350" cy="60" rx="16" ry="20" fill="#fbbf24" opacity="0.6" />
        <rect x="344" y="78" width="12" height="8" rx="2" fill="#f59e0b" opacity="0.5" />
        <line x1="350" y1="35" x2="350" y2="25" stroke="#fbbf24" strokeWidth="2" opacity="0.4" />
        <line x1="335" y1="42" x2="328" y2="35" stroke="#fbbf24" strokeWidth="2" opacity="0.4" />
        <line x1="365" y1="42" x2="372" y2="35" stroke="#fbbf24" strokeWidth="2" opacity="0.4" />
      </g>
      {/* Checkmark */}
      <g className="float-medium" style={{ animationDelay: '1.2s' }}>
        <circle cx="60" cy="180" r="16" fill="#22c55e" opacity="0.5" />
        <path d="M52 180 L58 186 L70 174" stroke="white" strokeWidth="3" fill="none" strokeLinecap="round" strokeLinejoin="round" />
      </g>
      <defs>
        <linearGradient id="faq-grad1" x1="0" y1="0" x2="1" y2="1">
          <stop offset="0%" stopColor="#3b82f6" />
          <stop offset="100%" stopColor="#1d4ed8" />
        </linearGradient>
        <linearGradient id="faq-grad2" x1="0" y1="0" x2="1" y2="1">
          <stop offset="0%" stopColor="#60a5fa" />
          <stop offset="100%" stopColor="#2563eb" />
        </linearGradient>
      </defs>
    </svg>
  );
}

export function ResourcesIllustration() {
  return (
    <svg viewBox="0 0 400 350" fill="none" xmlns="http://www.w3.org/2000/svg" className="illustration illustration--resources">
      {/* Book stack */}
      <g className="float-slow">
        <rect x="120" y="200" width="160" height="25" rx="4" fill="#1e40af" opacity="0.7" />
        <rect x="115" y="175" width="170" height="25" rx="4" fill="#2563eb" opacity="0.7" />
        <rect x="125" y="150" width="150" height="25" rx="4" fill="#3b82f6" opacity="0.7" />
        {/* Book lines */}
        <rect x="135" y="158" width="60" height="4" rx="2" fill="white" opacity="0.3" />
        <rect x="125" y="183" width="80" height="4" rx="2" fill="white" opacity="0.3" />
        <rect x="130" y="208" width="70" height="4" rx="2" fill="white" opacity="0.3" />
      </g>
      {/* Floating document */}
      <g className="float-medium" style={{ animationDelay: '0.5s' }}>
        <rect x="300" y="80" width="70" height="90" rx="8" fill="url(#res-grad1)" opacity="0.6" />
        <rect x="312" y="95" width="46" height="4" rx="2" fill="white" opacity="0.5" />
        <rect x="312" y="105" width="36" height="4" rx="2" fill="white" opacity="0.3" />
        <rect x="312" y="115" width="42" height="4" rx="2" fill="white" opacity="0.4" />
        <rect x="312" y="125" width="28" height="4" rx="2" fill="white" opacity="0.3" />
        <rect x="312" y="145" width="20" height="8" rx="4" fill="#60a5fa" opacity="0.5" />
      </g>
      {/* Play button */}
      <g className="float-fast" style={{ animationDelay: '1s' }}>
        <circle cx="60" cy="120" r="25" fill="url(#res-grad1)" opacity="0.5" />
        <polygon points="55,108 55,132 72,120" fill="white" opacity="0.6" />
      </g>
      {/* Graph/chart */}
      <g className="float-slow" style={{ animationDelay: '1.5s' }}>
        <rect x="40" y="240" width="60" height="60" rx="8" fill="url(#res-grad1)" opacity="0.4" />
        <rect x="50" y="275" width="8" height="15" rx="2" fill="white" opacity="0.5" />
        <rect x="62" y="265" width="8" height="25" rx="2" fill="white" opacity="0.5" />
        <rect x="74" y="255" width="8" height="35" rx="2" fill="white" opacity="0.5" />
      </g>
      {/* Download arrow */}
      <g className="bounce-down" style={{ animationDelay: '0.3s' }}>
        <circle cx="330" cy="260" r="20" fill="url(#res-grad1)" opacity="0.4" />
        <path d="M330 250 L330 268 M322 262 L330 270 L338 262" stroke="white" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round" opacity="0.6" />
      </g>
      {/* Sparkles */}
      <circle cx="180" cy="100" r="4" fill="#60a5fa" className="blink" />
      <circle cx="280" cy="250" r="3" fill="#3b82f6" className="blink" style={{ animationDelay: '0.7s' }} />
      <circle cx="100" cy="180" r="3" fill="#60a5fa" className="blink" style={{ animationDelay: '1.4s' }} />
      <defs>
        <linearGradient id="res-grad1" x1="0" y1="0" x2="1" y2="1">
          <stop offset="0%" stopColor="#60a5fa" />
          <stop offset="100%" stopColor="#2563eb" />
        </linearGradient>
      </defs>
    </svg>
  );
}

export function ParticleField() {
  const particles = Array.from({ length: 20 }, (_, i) => ({
    cx: Math.random() * 100,
    cy: Math.random() * 100,
    r: 1 + Math.random() * 2.5,
    delay: Math.random() * 3,
    dur: 3 + Math.random() * 4,
  }));

  return (
    <svg className="particle-field" viewBox="0 0 100 100" preserveAspectRatio="none">
      {particles.map((p, i) => (
        <circle
          key={i}
          cx={p.cx}
          cy={p.cy}
          r={p.r}
          fill="#3b82f6"
          opacity="0.15"
          className="particle"
          style={{ animationDelay: `${p.delay}s`, animationDuration: `${p.dur}s` }}
        />
      ))}
    </svg>
  );
}

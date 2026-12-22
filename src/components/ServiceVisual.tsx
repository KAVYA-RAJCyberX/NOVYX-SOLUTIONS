import type { ServiceVisualKind } from "../data/novyx";
import "./ServiceVisual.css";

interface ServiceVisualProps {
  kind: ServiceVisualKind;
}

export function ServiceVisual({ kind }: ServiceVisualProps) {
  switch (kind) {
    case "neural":
      return (
        <svg viewBox="0 0 320 220" className="svc-vis svc-vis--neural" aria-hidden="true">
          <defs>
            <linearGradient id="sv-grad-1" x1="0" y1="0" x2="1" y2="1">
              <stop offset="0%" stopColor="#7C3AED" />
              <stop offset="100%" stopColor="#EC4899" />
            </linearGradient>
          </defs>
          <g stroke="rgba(183,179,192,0.28)" strokeWidth="1.5">
            <line x1="50" y1="55" x2="160" y2="40" />
            <line x1="50" y1="55" x2="160" y2="110" />
            <line x1="50" y1="110" x2="160" y2="40" />
            <line x1="50" y1="110" x2="160" y2="110" />
            <line x1="50" y1="110" x2="160" y2="180" />
            <line x1="50" y1="165" x2="160" y2="110" />
            <line x1="50" y1="165" x2="160" y2="180" />
            <line x1="160" y1="40" x2="270" y2="85" />
            <line x1="160" y1="110" x2="270" y2="85" />
            <line x1="160" y1="110" x2="270" y2="145" />
            <line x1="160" y1="180" x2="270" y2="145" />
          </g>
          <line x1="50" y1="110" x2="160" y2="40" className="svc-pulse" stroke="url(#sv-grad-1)" strokeWidth="2.5" />
          <line x1="160" y1="40" x2="270" y2="85" className="svc-pulse" stroke="url(#sv-grad-1)" strokeWidth="2.5" />
          {[
            [50, 55],
            [50, 110],
            [50, 165],
            [160, 40],
            [160, 110],
            [160, 180],
            [270, 85],
            [270, 145],
          ].map(([cx, cy], i) => (
            <circle
              key={`${cx}-${cy}`}
              cx={cx}
              cy={cy}
              r={i >= 6 ? 9 : 7}
              fill={i % 2 === 0 ? "#7C3AED" : "#EC4899"}
              stroke="#FFFFFF"
              strokeWidth="1.5"
            />
          ))}
        </svg>
      );

    case "vision":
      return (
        <svg viewBox="0 0 320 220" className="svc-vis svc-vis--vision" aria-hidden="true">
          <rect x="24" y="24" width="272" height="172" rx="10" fill="rgba(255,255,255,0.03)" stroke="rgba(255,255,255,0.14)" />
          <line x1="24" y1="110" x2="296" y2="110" stroke="rgba(236,72,153,0.45)" strokeWidth="1.5" className="svc-scanline" />
          <g stroke="#7C3AED" strokeWidth="2" fill="none">
            <path d="M58 66 V52 H72 M116 52 H130 V66 M58 122 V136 H72 M116 136 H130 V122" />
          </g>
          <g stroke="#EC4899" strokeWidth="2" fill="none">
            <path d="M180 86 V72 H194 M246 72 H260 V86 M180 150 V164 H194 M246 164 H260 V150" />
          </g>
          <text x="60" y="45" fill="#B7B3C0" fontSize="9" fontFamily="Space Mono, monospace">
            OBJ_01 // ACTIVE
          </text>
          <text x="182" y="65" fill="#EC4899" fontSize="9" fontFamily="Space Mono, monospace">
            ZONE_B // VERIFIED
          </text>
        </svg>
      );

    case "software":
      return (
        <svg viewBox="0 0 320 220" className="svc-vis" aria-hidden="true">
          <rect x="34" y="28" width="180" height="120" rx="8" fill="#141226" stroke="rgba(124,58,237,0.45)" />
          <rect x="46" y="46" width="82" height="10" rx="4" fill="rgba(124,58,237,0.5)" />
          <rect x="46" y="68" width="140" height="8" rx="4" fill="rgba(255,255,255,0.14)" />
          <rect x="46" y="84" width="112" height="8" rx="4" fill="rgba(255,255,255,0.1)" />
          <rect x="106" y="72" width="180" height="120" rx="8" fill="#1A1734" stroke="rgba(236,72,153,0.55)" />
          <rect x="120" y="92" width="64" height="10" rx="4" fill="#EC4899" />
          <rect x="120" y="114" width="146" height="8" rx="4" fill="rgba(255,255,255,0.18)" />
          <rect x="120" y="132" width="120" height="8" rx="4" fill="rgba(255,255,255,0.12)" />
          <rect x="120" y="156" width="56" height="20" rx="10" fill="#7C3AED" />
        </svg>
      );

    case "devices":
      return (
        <svg viewBox="0 0 320 220" className="svc-vis" aria-hidden="true">
          <rect x="32" y="34" width="196" height="132" rx="10" fill="#141226" stroke="rgba(255,255,255,0.22)" />
          <rect x="46" y="52" width="168" height="94" rx="4" fill="rgba(124,58,237,0.12)" />
          <rect x="196" y="64" width="84" height="130" rx="12" fill="#191632" stroke="#EC4899" strokeWidth="1.5" />
          <rect x="210" y="82" width="56" height="10" rx="4" fill="#EC4899" />
          <rect x="210" y="102" width="56" height="44" rx="6" fill="rgba(124,58,237,0.35)" />
          <rect x="210" y="156" width="40" height="8" rx="4" fill="rgba(255,255,255,0.24)" />
        </svg>
      );

    case "workflow":
      return (
        <svg viewBox="0 0 320 220" className="svc-vis" aria-hidden="true">
          <path d="M74 68 H148 V110 H246" fill="none" stroke="#7C3AED" strokeWidth="2.5" className="svc-pulse" />
          <path d="M74 152 H148 V110" fill="none" stroke="rgba(236,72,153,0.6)" strokeWidth="2" />
          <rect x="26" y="48" width="56" height="40" rx="8" fill="#191632" stroke="#7C3AED" />
          <rect x="26" y="132" width="56" height="40" rx="8" fill="#191632" stroke="#EC4899" />
          <rect x="128" y="90" width="64" height="40" rx="8" fill="#231D4B" stroke="#FFFFFF" strokeOpacity="0.4" />
          <rect x="236" y="90" width="56" height="40" rx="8" fill="#7C3AED" />
        </svg>
      );

    case "streams":
      return (
        <svg viewBox="0 0 320 220" className="svc-vis" aria-hidden="true">
          <path d="M24 62 C110 62, 110 110, 296 110" fill="none" stroke="#7C3AED" strokeWidth="2" className="svc-pulse" />
          <path d="M24 110 C120 110, 180 110, 296 110" fill="none" stroke="#FFFFFF" strokeOpacity="0.35" strokeWidth="2" />
          <path d="M24 158 C110 158, 110 110, 296 110" fill="none" stroke="#EC4899" strokeWidth="2" className="svc-pulse" />
          <circle cx="160" cy="110" r="18" fill="#141226" stroke="#EC4899" strokeWidth="2" />
          <circle cx="160" cy="110" r="6" fill="#FFFFFF" />
        </svg>
      );
  }
}

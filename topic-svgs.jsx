/**
 * topic-svgs.jsx
 *
 * Reusable library of topic-themed SVG illustrations for the Pi-Lens Arena
 * difficulty cards (image slot: 120×120 px, pinned top-right).
 *
 * Conventions:
 *  - Each component renders an <svg viewBox="0 0 120 120"> filling its container.
 *  - All strokes/fills use `currentColor` so the parent's text-color drives
 *    the artwork hue. Use a wrapper with `text-[#hex]` to set color.
 *  - Style: minimal line-art, ~10 paths each. Designed to read at 120×120.
 *
 * Coverage: 104 topics — 33 Physics, 33 Chemistry, 38 Biology.
 *
 * Usage:
 *   import { TOPIC_SVGS, TOPIC_META } from "./topic-svgs";
 *   const Art = TOPIC_SVGS[topicId];
 *   return <div className="text-[#378567] w-[120px] h-[120px]"><Art/></div>;
 */

import React from "react";

const P = {
  viewBox: "0 0 120 120",
  className: "w-full h-full",
  preserveAspectRatio: "xMidYMid meet",
  fill: "none",
  stroke: "currentColor",
};

// ───────────────────────────────────────────────────────────────────────────
// Physics (33)
// ───────────────────────────────────────────────────────────────────────────

export const LawsOfMotion = () => (
  <svg {...P}>
    <line x1="14" y1="86" x2="106" y2="86" strokeWidth="1.5" />
    {[22,32,42,52,62,72,82,92,102].map(x => <line key={x} x1={x} y1="86" x2={x-6} y2="98" strokeWidth="0.8"/>)}
    <rect x="40" y="56" width="34" height="30" strokeWidth="2" />
    <line x1="74" y1="71" x2="106" y2="71" strokeWidth="2" />
    <polygon points="100,65 110,71 100,77" fill="currentColor" stroke="currentColor" strokeWidth="0.5" />
    <text x="86" y="62" fontSize="11" fontWeight="700" stroke="none" fill="currentColor">F</text>
  </svg>
);

export const ElectromagneticInduction = () => (
  <svg {...P}>
    {[36,50,64,78,92].map(cy => <ellipse key={cy} cx="60" cy={cy} rx="22" ry="5" strokeWidth="1.5"/>)}
    <rect x="50" y="6" width="20" height="24" strokeWidth="2" />
    <line x1="50" y1="18" x2="70" y2="18" strokeWidth="1.5" />
    <text x="55" y="15" fontSize="8" fontWeight="700" stroke="none" fill="currentColor">N</text>
    <text x="55" y="28" fontSize="8" fontWeight="700" stroke="none" fill="currentColor">S</text>
    <line x1="34" y1="14" x2="46" y2="14" strokeWidth="1.5" />
    <polygon points="42,10 48,14 42,18" fill="currentColor" stroke="currentColor" strokeWidth="0.5" />
    <line x1="14" y1="100" x2="38" y2="100" strokeWidth="1.5" />
    <line x1="82" y1="100" x2="106" y2="100" strokeWidth="1.5" />
  </svg>
);

export const RayOptics = () => (
  <svg {...P}>
    <line x1="8" y1="60" x2="112" y2="60" strokeWidth="0.8" strokeDasharray="3 3" />
    <path d="M60 22 Q 78 60 60 98 Q 42 60 60 22 Z" strokeWidth="2" />
    <line x1="10" y1="40" x2="51" y2="40" strokeWidth="1.5" />
    <line x1="10" y1="60" x2="51" y2="60" strokeWidth="1.5" />
    <line x1="10" y1="80" x2="51" y2="80" strokeWidth="1.5" />
    <line x1="69" y1="40" x2="100" y2="60" strokeWidth="1.5" />
    <line x1="69" y1="60" x2="110" y2="60" strokeWidth="1.5" />
    <line x1="69" y1="80" x2="100" y2="60" strokeWidth="1.5" />
    <circle cx="100" cy="60" r="2.5" fill="currentColor" />
  </svg>
);

export const Oscillations = () => (
  <svg {...P}>
    <line x1="14" y1="60" x2="108" y2="60" strokeWidth="1.5" />
    <line x1="14" y1="20" x2="14" y2="100" strokeWidth="1.5" />
    <path d="M14 60 C 22 22, 36 22, 44 60 S 66 98, 74 60 S 96 22, 104 60" strokeWidth="2" />
    <circle cx="44" cy="60" r="2" fill="currentColor" />
    <circle cx="74" cy="60" r="2" fill="currentColor" />
  </svg>
);

export const CurrentElectricity = () => (
  <svg {...P}>
    <line x1="30" y1="38" x2="30" y2="78" strokeWidth="3" />
    <line x1="36" y1="48" x2="36" y2="68" strokeWidth="2" />
    <polyline points="55,38 60,28 70,48 80,28 85,38" strokeWidth="1.5" />
    <line x1="33" y1="38" x2="55" y2="38" strokeWidth="1.5" />
    <line x1="85" y1="38" x2="100" y2="38" strokeWidth="1.5" />
    <line x1="100" y1="38" x2="100" y2="92" strokeWidth="1.5" />
    <line x1="100" y1="92" x2="20" y2="92" strokeWidth="1.5" />
    <line x1="20" y1="92" x2="20" y2="58" strokeWidth="1.5" />
    <line x1="20" y1="58" x2="33" y2="58" strokeWidth="1.5" />
    <line x1="33" y1="58" x2="33" y2="78" strokeWidth="1.5" />
    <polygon points="58,88 64,92 58,96" fill="currentColor" />
  </svg>
);

export const MagnetismAndMatter = () => (
  <svg {...P}>
    <rect x="40" y="55" width="40" height="20" strokeWidth="2" />
    <line x1="60" y1="55" x2="60" y2="75" strokeWidth="1.5" />
    <text x="46" y="69" fontSize="10" fontWeight="700" stroke="none" fill="currentColor">N</text>
    <text x="68" y="69" fontSize="10" fontWeight="700" stroke="none" fill="currentColor">S</text>
    <path d="M40 60 Q 18 30, 18 65 Q 18 100, 40 70" strokeWidth="1.2" />
    <path d="M80 60 Q 102 30, 102 65 Q 102 100, 80 70" strokeWidth="1.2" />
    <path d="M40 65 Q 28 50, 30 65 Q 32 80, 40 68" strokeWidth="1" />
    <path d="M80 65 Q 92 50, 90 65 Q 88 80, 80 68" strokeWidth="1" />
  </svg>
);

export const ExperimentalPhysics = () => (
  <svg {...P}>
    <line x1="18" y1="100" x2="106" y2="100" strokeWidth="1.5" />
    <line x1="18" y1="20" x2="18" y2="100" strokeWidth="1.5" />
    {[36,52,68,84,100].map(y => <line key={y} x1="14" y1={y} x2="18" y2={y} strokeWidth="1"/>)}
    {[34,50,66,82,98].map(x => <line key={x} x1={x} y1="100" x2={x} y2="104" strokeWidth="1"/>)}
    <line x1="22" y1="92" x2="100" y2="28" strokeWidth="1.5" strokeDasharray="3 3" />
    <circle cx="34" cy="80" r="2.5" fill="currentColor" />
    <circle cx="50" cy="68" r="2.5" fill="currentColor" />
    <circle cx="66" cy="54" r="2.5" fill="currentColor" />
    <circle cx="82" cy="42" r="2.5" fill="currentColor" />
    <circle cx="98" cy="30" r="2.5" fill="currentColor" />
  </svg>
);

export const ElectricChargesAndFields = () => (
  <svg {...P}>
    <circle cx="34" cy="60" r="11" strokeWidth="2" />
    <line x1="29" y1="60" x2="39" y2="60" strokeWidth="2" />
    <line x1="34" y1="55" x2="34" y2="65" strokeWidth="2" />
    <circle cx="86" cy="60" r="11" strokeWidth="2" />
    <line x1="81" y1="60" x2="91" y2="60" strokeWidth="2" />
    <line x1="46" y1="60" x2="74" y2="60" strokeWidth="1.5" />
    <polygon points="68,57 76,60 68,63" fill="currentColor" />
    <path d="M40 50 Q 60 32, 80 50" strokeWidth="1" />
    <path d="M40 70 Q 60 88, 80 70" strokeWidth="1" />
  </svg>
);

export const SemiconductorElectronics = () => (
  <svg {...P}>
    <line x1="14" y1="60" x2="42" y2="60" strokeWidth="2" />
    <polygon points="42,38 78,60 42,82" strokeWidth="2" />
    <line x1="78" y1="38" x2="78" y2="82" strokeWidth="2" />
    <line x1="78" y1="60" x2="106" y2="60" strokeWidth="2" />
    <line x1="22" y1="46" x2="34" y2="46" strokeWidth="1" />
    <line x1="86" y1="46" x2="98" y2="46" strokeWidth="1" />
  </svg>
);

export const MovingChargesAndMagnetism = () => (
  <svg {...P}>
    <line x1="60" y1="14" x2="60" y2="106" strokeWidth="2.5" />
    <polygon points="55,18 60,8 65,18" fill="currentColor" />
    <circle cx="60" cy="60" r="18" strokeWidth="1.5" />
    <circle cx="60" cy="60" r="30" strokeWidth="1.5" />
    <circle cx="60" cy="60" r="42" strokeWidth="1.5" />
    <polygon points="76,55 84,60 76,65" fill="currentColor" />
    <polygon points="36,55 44,60 36,65" fill="currentColor" />
  </svg>
);

export const Atoms = () => (
  <svg {...P}>
    <circle cx="60" cy="60" r="5" fill="currentColor" />
    <ellipse cx="60" cy="60" rx="40" ry="14" strokeWidth="1.4" />
    <ellipse cx="60" cy="60" rx="14" ry="40" strokeWidth="1.4" />
    <ellipse cx="60" cy="60" rx="32" ry="32" strokeWidth="1.2" strokeDasharray="3 3" />
    <circle cx="100" cy="60" r="2.5" fill="currentColor" />
    <circle cx="60" cy="20" r="2.5" fill="currentColor" />
    <circle cx="32" cy="82" r="2.5" fill="currentColor" />
  </svg>
);

export const DualNatureRadiationMatter = () => (
  <svg {...P}>
    <path d="M14 60 Q 22 36, 30 60 T 46 60 T 56 60" strokeWidth="2" />
    <line x1="60" y1="20" x2="60" y2="100" strokeWidth="1" strokeDasharray="3 3" />
    <circle cx="76" cy="42" r="4" fill="currentColor" />
    <circle cx="92" cy="64" r="4" fill="currentColor" />
    <circle cx="68" cy="76" r="4" fill="currentColor" />
    <circle cx="100" cy="48" r="4" fill="currentColor" />
    <circle cx="84" cy="92" r="4" fill="currentColor" />
  </svg>
);

export const Nuclei = () => (
  <svg {...P}>
    <circle cx="50" cy="52" r="9" fill="currentColor" />
    <circle cx="68" cy="58" r="9" strokeWidth="1.5" />
    <circle cx="56" cy="70" r="9" fill="currentColor" />
    <circle cx="72" cy="72" r="9" strokeWidth="1.5" />
    <circle cx="60" cy="60" r="32" strokeWidth="1.4" strokeDasharray="2 3" />
  </svg>
);

export const AlternatingCurrent = () => (
  <svg {...P}>
    <line x1="14" y1="60" x2="108" y2="60" strokeWidth="1" strokeDasharray="3 3" />
    <line x1="14" y1="20" x2="14" y2="100" strokeWidth="1.5" />
    <path d="M14 60 Q 28 22, 42 60 T 70 60 T 98 60" strokeWidth="2" />
    <text x="84" y="100" fontSize="14" fontWeight="700" stroke="none" fill="currentColor">~</text>
  </svg>
);

export const ElectrostaticPotentialCapacitance = () => (
  <svg {...P}>
    <line x1="40" y1="22" x2="80" y2="22" strokeWidth="3" />
    <line x1="40" y1="98" x2="80" y2="98" strokeWidth="3" />
    <line x1="60" y1="22" x2="60" y2="2" strokeWidth="1.5" />
    <line x1="60" y1="98" x2="60" y2="118" strokeWidth="1.5" />
    {[48,60,72].map(x => <line key={x} x1={x} y1="30" x2={x} y2="90" strokeWidth="1"/>)}
    <text x="22" y="28" fontSize="10" fontWeight="700" stroke="none" fill="currentColor">+</text>
    <text x="22" y="104" fontSize="10" fontWeight="700" stroke="none" fill="currentColor">−</text>
  </svg>
);

export const CommunicationSystems = () => (
  <svg {...P}>
    <line x1="60" y1="32" x2="60" y2="92" strokeWidth="2" />
    <line x1="50" y1="32" x2="70" y2="32" strokeWidth="2" />
    <line x1="55" y1="92" x2="65" y2="92" strokeWidth="2" />
    <path d="M28 50 Q 60 28, 92 50" strokeWidth="1.4" />
    <path d="M18 60 Q 60 22, 102 60" strokeWidth="1.4" />
    <path d="M10 70 Q 60 18, 110 70" strokeWidth="1.4" />
  </svg>
);

export const WaveOptics = () => (
  <svg {...P}>
    <rect x="14" y="20" width="9" height="80" fill="currentColor" />
    <rect x="29" y="20" width="9" height="80" strokeWidth="1.5" />
    <rect x="44" y="20" width="9" height="80" fill="currentColor" />
    <rect x="59" y="20" width="9" height="80" strokeWidth="1.5" />
    <rect x="74" y="20" width="9" height="80" fill="currentColor" />
    <rect x="89" y="20" width="9" height="80" strokeWidth="1.5" />
  </svg>
);

export const ElectromagneticWaves = () => (
  <svg {...P}>
    <line x1="14" y1="60" x2="108" y2="60" strokeWidth="0.8" strokeDasharray="3 3" />
    <path d="M14 60 Q 22 36, 30 60 T 46 60 T 62 60 T 78 60 T 94 60 T 108 60" strokeWidth="2" />
    <line x1="22" y1="48" x2="22" y2="40" strokeWidth="1.5" />
    <line x1="38" y1="72" x2="38" y2="80" strokeWidth="1.5" />
    <line x1="54" y1="48" x2="54" y2="40" strokeWidth="1.5" />
    <line x1="70" y1="72" x2="70" y2="80" strokeWidth="1.5" />
    <line x1="86" y1="48" x2="86" y2="40" strokeWidth="1.5" />
    <line x1="102" y1="72" x2="102" y2="80" strokeWidth="1.5" />
  </svg>
);

export const MotionInAPlane = () => (
  <svg {...P}>
    <line x1="20" y1="100" x2="106" y2="100" strokeWidth="1.5" />
    <line x1="20" y1="20" x2="20" y2="100" strokeWidth="1.5" />
    <line x1="20" y1="100" x2="86" y2="40" strokeWidth="2.5" />
    <polygon points="80,40 92,36 88,48" fill="currentColor" />
    <line x1="20" y1="100" x2="86" y2="100" strokeWidth="1" strokeDasharray="3 3" />
    <line x1="86" y1="100" x2="86" y2="40" strokeWidth="1" strokeDasharray="3 3" />
  </svg>
);

export const CircularMotion = () => (
  <svg {...P}>
    <circle cx="60" cy="60" r="30" strokeWidth="2" />
    <circle cx="60" cy="60" r="2" fill="currentColor" />
    <line x1="60" y1="60" x2="84" y2="42" strokeWidth="1.5" />
    <line x1="84" y1="42" x2="106" y2="74" strokeWidth="2" />
    <polygon points="100,68 110,74 102,80" fill="currentColor" />
    <circle cx="84" cy="42" r="3.5" fill="currentColor" />
  </svg>
);

export const KineticTheory = () => (
  <svg {...P}>
    <rect x="20" y="20" width="80" height="80" strokeWidth="2" />
    {[[30,32],[58,38],[80,28],[42,58],[68,62],[88,52],[28,82],[54,86],[82,80]].map(([cx,cy],i) => (
      <circle key={i} cx={cx} cy={cy} r="3" fill="currentColor" />
    ))}
    <line x1="30" y1="32" x2="36" y2="28" strokeWidth="1" />
    <line x1="58" y1="38" x2="54" y2="44" strokeWidth="1" />
    <line x1="68" y1="62" x2="74" y2="58" strokeWidth="1" />
    <line x1="54" y1="86" x2="50" y2="92" strokeWidth="1" />
  </svg>
);

export const PhysicalWorld = () => (
  <svg {...P}>
    <circle cx="20" cy="60" r="2" fill="currentColor" />
    <circle cx="40" cy="60" r="6" strokeWidth="1.5" />
    <circle cx="65" cy="60" r="14" strokeWidth="1.5" />
    <circle cx="98" cy="60" r="22" strokeWidth="1.5" />
    <line x1="14" y1="100" x2="106" y2="100" strokeWidth="1.5" />
    <polygon points="100,95 110,100 100,105" fill="currentColor" />
  </svg>
);

export const MechanicalPropertiesSolids = () => (
  <svg {...P}>
    <line x1="14" y1="40" x2="14" y2="80" strokeWidth="2.5" />
    {[44,52,60,68,76].map(y => <line key={y} x1="14" y1={y} x2="20" y2={y+6} strokeWidth="1"/>)}
    <line x1="14" y1="60" x2="22" y2="60" strokeWidth="2" />
    <polyline points="22,60 28,40 36,80 44,40 52,80 60,40 68,80 76,40 84,80 92,60" strokeWidth="1.5" />
    <line x1="92" y1="60" x2="100" y2="60" strokeWidth="2" />
    <polygon points="98,55 110,60 98,65" fill="currentColor" />
  </svg>
);

export const MechanicalPropertiesFluids = () => (
  <svg {...P}>
    <path d="M14 38 L60 38 L70 58 L106 58" strokeWidth="2" />
    <path d="M14 80 L60 80 L70 60" strokeWidth="2" />
    <polygon points="36,55 46,60 36,65" fill="currentColor" />
    <polygon points="86,55 96,60 86,65" fill="currentColor" />
    <line x1="20" y1="50" x2="56" y2="50" strokeWidth="1" strokeDasharray="3 3" />
    <line x1="20" y1="68" x2="56" y2="68" strokeWidth="1" strokeDasharray="3 3" />
    <line x1="76" y1="60" x2="100" y2="60" strokeWidth="1" strokeDasharray="3 3" />
  </svg>
);

export const RotationalMotion = () => (
  <svg {...P}>
    <circle cx="60" cy="60" r="34" strokeWidth="2" />
    <circle cx="60" cy="60" r="4" fill="currentColor" />
    <line x1="60" y1="26" x2="60" y2="94" strokeWidth="1.5" />
    <line x1="26" y1="60" x2="94" y2="60" strokeWidth="1.5" />
    <line x1="36" y1="36" x2="84" y2="84" strokeWidth="1.5" />
    <line x1="84" y1="36" x2="36" y2="84" strokeWidth="1.5" />
    <path d="M88 28 A 30 30 0 0 1 100 50" strokeWidth="1.5" />
    <polygon points="96,46 102,52 92,54" fill="currentColor" />
  </svg>
);

export const Waves = () => (
  <svg {...P}>
    <line x1="14" y1="60" x2="108" y2="60" strokeWidth="0.8" strokeDasharray="3 3" />
    <path d="M14 60 Q 28 22, 42 60 T 70 60 T 98 60" strokeWidth="2" />
    <line x1="28" y1="36" x2="28" y2="60" strokeWidth="1" strokeDasharray="2 2" />
    <line x1="56" y1="60" x2="56" y2="84" strokeWidth="1" strokeDasharray="2 2" />
    <line x1="84" y1="36" x2="84" y2="60" strokeWidth="1" strokeDasharray="2 2" />
  </svg>
);

export const MotionInStraightLine = () => (
  <svg {...P}>
    <line x1="14" y1="60" x2="106" y2="60" strokeWidth="2" />
    <polygon points="100,55 110,60 100,65" fill="currentColor" />
    {[20,38,56,74,92].map(x => <line key={x} x1={x} y1="55" x2={x} y2="65" strokeWidth="1.4"/>)}
    <rect x="34" y="44" width="14" height="14" strokeWidth="2" />
    <line x1="48" y1="44" x2="58" y2="38" strokeWidth="1" strokeDasharray="2 2" />
    <line x1="48" y1="58" x2="58" y2="64" strokeWidth="1" strokeDasharray="2 2" />
  </svg>
);

export const ThermalPropertiesOfMatter = () => (
  <svg {...P}>
    <rect x="14" y="40" width="32" height="40" strokeWidth="2" />
    <rect x="74" y="40" width="32" height="40" strokeWidth="2" />
    <line x1="46" y1="50" x2="74" y2="50" strokeWidth="1.5" />
    <polygon points="68,47 76,50 68,53" fill="currentColor" />
    <line x1="46" y1="60" x2="74" y2="60" strokeWidth="1.5" />
    <polygon points="68,57 76,60 68,63" fill="currentColor" />
    <line x1="46" y1="70" x2="74" y2="70" strokeWidth="1.5" />
    <polygon points="68,67 76,70 68,73" fill="currentColor" />
    <path d="M22 96 Q 24 80, 30 80 Q 36 80, 38 96" strokeWidth="1.5" />
  </svg>
);

export const UnitsAndMeasurements = () => (
  <svg {...P}>
    <rect x="14" y="48" width="92" height="24" strokeWidth="2" />
    {[20,28,36,44,52,60,68,76,84,92,100].map((x,i) => (
      <line key={x} x1={x} y1="48" x2={x} y2={i%5===0 ? "60" : "55"} strokeWidth="1" />
    ))}
    <line x1="14" y1="48" x2="106" y2="48" strokeWidth="2" />
    <text x="16" y="84" fontSize="9" fontWeight="700" stroke="none" fill="currentColor">0</text>
    <text x="56" y="84" fontSize="9" fontWeight="700" stroke="none" fill="currentColor">5</text>
    <text x="92" y="84" fontSize="9" fontWeight="700" stroke="none" fill="currentColor">10</text>
  </svg>
);

export const Gravitation = () => (
  <svg {...P}>
    <circle cx="60" cy="86" r="22" strokeWidth="2" />
    <path d="M40 86 Q 50 78, 60 86 Q 70 94, 80 86" strokeWidth="1" />
    <path d="M44 96 Q 60 88, 76 96" strokeWidth="1" />
    <circle cx="60" cy="22" r="5" fill="currentColor" />
    <line x1="60" y1="30" x2="60" y2="56" strokeWidth="1.5" />
    <polygon points="56,52 60,62 64,52" fill="currentColor" />
    <text x="68" y="46" fontSize="10" fontWeight="700" stroke="none" fill="currentColor">g</text>
  </svg>
);

export const CenterOfMass = () => (
  <svg {...P}>
    <circle cx="30" cy="36" r="7" fill="currentColor" />
    <circle cx="86" cy="48" r="11" fill="currentColor" />
    <circle cx="54" cy="88" r="5" fill="currentColor" />
    <line x1="30" y1="36" x2="60" y2="56" strokeWidth="0.8" strokeDasharray="2 2" />
    <line x1="86" y1="48" x2="60" y2="56" strokeWidth="0.8" strokeDasharray="2 2" />
    <line x1="54" y1="88" x2="60" y2="56" strokeWidth="0.8" strokeDasharray="2 2" />
    <circle cx="60" cy="56" r="5" strokeWidth="2" />
    <line x1="55" y1="56" x2="65" y2="56" strokeWidth="1" />
    <line x1="60" y1="51" x2="60" y2="61" strokeWidth="1" />
  </svg>
);

export const MathematicalToolsVectors = () => (
  <svg {...P}>
    <line x1="20" y1="100" x2="106" y2="100" strokeWidth="1" />
    <line x1="20" y1="100" x2="20" y2="14" strokeWidth="1" />
    <line x1="20" y1="100" x2="92" y2="36" strokeWidth="2.5" />
    <polygon points="86,34 100,32 92,46" fill="currentColor" />
    <line x1="20" y1="100" x2="58" y2="100" strokeWidth="1.5" strokeDasharray="3 3" />
    <line x1="58" y1="100" x2="92" y2="36" strokeWidth="1.5" strokeDasharray="3 3" />
  </svg>
);

export const WorkEnergyPower = () => (
  <svg {...P}>
    <polygon points="14,100 100,100 100,40" strokeWidth="2" />
    {[20,30,40,50,60,70,80,90].map(x => <line key={x} x1={x} y1="100" x2={x-4} y2="108" strokeWidth="0.8"/>)}
    <g transform="translate(60,68) rotate(-35)">
      <rect x="0" y="0" width="18" height="18" strokeWidth="2" />
    </g>
    <line x1="60" y1="56" x2="40" y2="68" strokeWidth="2" />
    <polygon points="44,64 36,72 44,72" fill="currentColor" />
  </svg>
);

// ───────────────────────────────────────────────────────────────────────────
// Chemistry (33)
// ───────────────────────────────────────────────────────────────────────────

export const Hydrocarbons = () => (
  <svg {...P}>
    <polygon points="60,22 96,42 96,82 60,102 24,82 24,42" strokeWidth="2" />
    <circle cx="60" cy="62" r="22" strokeWidth="1.5" />
  </svg>
);

export const Thermodynamics = () => (
  <svg {...P}>
    <rect x="55" y="14" width="10" height="68" rx="5" strokeWidth="2" />
    <circle cx="60" cy="92" r="14" strokeWidth="2" />
    <line x1="60" y1="38" x2="60" y2="82" strokeWidth="6" strokeLinecap="round" />
    <circle cx="60" cy="92" r="9" fill="currentColor" />
    {[24,36,48,60,72].map(y => <line key={y} x1="68" y1={y} x2="74" y2={y} strokeWidth="1"/>)}
  </svg>
);

export const SolidState = () => (
  <svg {...P}>
    <rect x="22" y="22" width="56" height="56" strokeWidth="1.5" />
    <rect x="42" y="42" width="56" height="56" strokeWidth="1.5" />
    <line x1="22" y1="22" x2="42" y2="42" strokeWidth="1.5" />
    <line x1="78" y1="22" x2="98" y2="42" strokeWidth="1.5" />
    <line x1="22" y1="78" x2="42" y2="98" strokeWidth="1.5" />
    <line x1="78" y1="78" x2="98" y2="98" strokeWidth="1.5" />
    {[[22,22],[78,22],[42,42],[98,42],[22,78],[78,78],[42,98],[98,98]].map(([cx,cy],i) => (
      <circle key={i} cx={cx} cy={cy} r="3" fill="currentColor" />
    ))}
  </svg>
);

export const CoordinationCompounds = () => (
  <svg {...P}>
    <line x1="60" y1="29" x2="60" y2="51" strokeWidth="1.5" />
    <line x1="60" y1="69" x2="60" y2="91" strokeWidth="1.5" />
    <line x1="29" y1="60" x2="51" y2="60" strokeWidth="1.5" />
    <line x1="69" y1="60" x2="91" y2="60" strokeWidth="1.5" />
    <line x1="38" y1="38" x2="53" y2="53" strokeWidth="1.5" />
    <line x1="67" y1="67" x2="82" y2="82" strokeWidth="1.5" />
    <circle cx="60" cy="60" r="9" fill="currentColor" />
    <circle cx="60" cy="22" r="6" strokeWidth="1.5" />
    <circle cx="60" cy="98" r="6" strokeWidth="1.5" />
    <circle cx="22" cy="60" r="6" strokeWidth="1.5" />
    <circle cx="98" cy="60" r="6" strokeWidth="1.5" />
    <circle cx="34" cy="34" r="6" strokeWidth="1.5" />
    <circle cx="86" cy="86" r="6" strokeWidth="1.5" />
  </svg>
);

export const Solutions = () => (
  <svg {...P}>
    <path d="M30 30 L30 90 Q 30 100, 40 100 L80 100 Q 90 100, 90 90 L90 30" strokeWidth="2" />
    <line x1="22" y1="30" x2="98" y2="30" strokeWidth="2" />
    <line x1="32" y1="60" x2="88" y2="60" strokeWidth="1" strokeDasharray="3 3" />
    <circle cx="42" cy="74" r="2.5" fill="currentColor" />
    <circle cx="58" cy="82" r="2.5" fill="currentColor" />
    <circle cx="74" cy="68" r="2.5" fill="currentColor" />
    <circle cx="50" cy="92" r="2.5" fill="currentColor" />
    <circle cx="78" cy="88" r="2.5" fill="currentColor" />
    <circle cx="64" cy="92" r="2.5" fill="currentColor" />
  </svg>
);

export const SurfaceChemistry = () => (
  <svg {...P}>
    <rect x="14" y="74" width="92" height="28" strokeWidth="2" />
    {[22,38,54,70,86,102].map(cx => <circle key={cx} cx={cx} cy="68" r="4" fill="currentColor"/>)}
    <circle cx="34" cy="36" r="3" strokeWidth="1.5" />
    <circle cx="60" cy="24" r="3" strokeWidth="1.5" />
    <circle cx="82" cy="40" r="3" strokeWidth="1.5" />
    <line x1="34" y1="42" x2="34" y2="54" strokeWidth="1" strokeDasharray="2 2" />
    <line x1="60" y1="30" x2="60" y2="54" strokeWidth="1" strokeDasharray="2 2" />
    <line x1="82" y1="46" x2="82" y2="54" strokeWidth="1" strokeDasharray="2 2" />
  </svg>
);

export const ChemistryEverydayLife = () => (
  <svg {...P}>
    <ellipse cx="60" cy="60" rx="42" ry="14" strokeWidth="2" />
    <line x1="60" y1="46" x2="60" y2="74" strokeWidth="2" />
    <line x1="30" y1="60" x2="36" y2="60" strokeWidth="1" />
    <line x1="84" y1="60" x2="90" y2="60" strokeWidth="1" />
    <path d="M22 60 Q 22 50 28 50" strokeWidth="1" />
    <path d="M98 60 Q 98 70 92 70" strokeWidth="1" />
  </svg>
);

export const Polymers = () => (
  <svg {...P}>
    <line x1="6" y1="60" x2="14" y2="60" strokeWidth="2" strokeDasharray="3 3" />
    <circle cx="22" cy="60" r="8" strokeWidth="1.5" />
    <line x1="30" y1="60" x2="38" y2="60" strokeWidth="2" />
    <circle cx="46" cy="60" r="8" strokeWidth="1.5" />
    <line x1="54" y1="60" x2="62" y2="60" strokeWidth="2" />
    <circle cx="70" cy="60" r="8" strokeWidth="1.5" />
    <line x1="78" y1="60" x2="86" y2="60" strokeWidth="2" />
    <circle cx="94" cy="60" r="8" strokeWidth="1.5" />
    <line x1="102" y1="60" x2="110" y2="60" strokeWidth="2" strokeDasharray="3 3" />
    <line x1="22" y1="68" x2="22" y2="76" strokeWidth="1" />
    <line x1="46" y1="68" x2="46" y2="76" strokeWidth="1" />
    <line x1="70" y1="68" x2="70" y2="76" strokeWidth="1" />
    <line x1="94" y1="68" x2="94" y2="76" strokeWidth="1" />
  </svg>
);

export const Electrochemistry = () => (
  <svg {...P}>
    <path d="M14 50 L14 96 Q 14 100 18 100 L48 100 Q 52 100 52 96 L52 50" strokeWidth="2" />
    <path d="M68 50 L68 96 Q 68 100 72 100 L102 100 Q 106 100 106 96 L106 50" strokeWidth="2" />
    <line x1="33" y1="34" x2="33" y2="86" strokeWidth="2.5" />
    <line x1="87" y1="34" x2="87" y2="86" strokeWidth="2.5" />
    <line x1="33" y1="34" x2="87" y2="34" strokeWidth="1.5" />
    <path d="M33 56 Q 60 36 87 56" strokeWidth="1.5" strokeDasharray="3 3" />
    <text x="29" y="28" fontSize="11" fontWeight="700" stroke="none" fill="currentColor">−</text>
    <text x="83" y="28" fontSize="11" fontWeight="700" stroke="none" fill="currentColor">+</text>
  </svg>
);

export const Biomolecules = () => (
  <svg {...P}>
    <polygon points="60,28 88,46 88,76 60,94 32,76 32,46" strokeWidth="2" />
    <circle cx="60" cy="20" r="3" fill="currentColor" />
    <line x1="60" y1="28" x2="60" y2="22" strokeWidth="1" />
    <circle cx="32" cy="46" r="3" fill="currentColor" />
    <line x1="32" y1="46" x2="22" y2="40" strokeWidth="1" />
    <circle cx="22" cy="40" r="3" fill="currentColor" />
    <circle cx="32" cy="76" r="3" fill="currentColor" />
    <line x1="32" y1="76" x2="22" y2="82" strokeWidth="1" />
    <circle cx="22" cy="82" r="3" fill="currentColor" />
    <circle cx="60" cy="94" r="3" fill="currentColor" />
    <line x1="60" y1="94" x2="60" y2="104" strokeWidth="1" />
    <circle cx="60" cy="104" r="3" fill="currentColor" />
    <circle cx="88" cy="76" r="3" fill="currentColor" />
    <line x1="88" y1="76" x2="98" y2="82" strokeWidth="1" />
    <circle cx="98" cy="82" r="3" fill="currentColor" />
    <circle cx="88" cy="46" r="3" fill="currentColor" />
  </svg>
);

export const PrinciplesQualitativeAnalysis = () => (
  <svg {...P}>
    <path d="M44 16 L44 90 Q 44 100, 60 100 Q 76 100, 76 90 L76 16" strokeWidth="2" />
    <line x1="40" y1="16" x2="80" y2="16" strokeWidth="2" />
    <rect x="46" y="78" width="28" height="14" fill="currentColor" />
    <line x1="46" y1="50" x2="74" y2="50" strokeWidth="1" />
    <line x1="46" y1="62" x2="74" y2="62" strokeWidth="1" strokeDasharray="2 2" />
    <line x1="46" y1="68" x2="74" y2="68" strokeWidth="1" strokeDasharray="2 2" />
  </svg>
);

export const AldehydesKetonesCarboxylic = () => (
  <svg {...P}>
    <circle cx="46" cy="62" r="6" fill="currentColor" />
    <line x1="50" y1="56" x2="68" y2="42" strokeWidth="2" />
    <line x1="56" y1="60" x2="74" y2="46" strokeWidth="2" />
    <circle cx="80" cy="38" r="8" strokeWidth="2" />
    <line x1="40" y1="62" x2="22" y2="62" strokeWidth="2" />
    <circle cx="14" cy="62" r="4" strokeWidth="2" />
    <line x1="46" y1="68" x2="46" y2="86" strokeWidth="2" />
    <circle cx="46" cy="92" r="4" strokeWidth="2" />
  </svg>
);

export const AlcoholsPhenolsEthers = () => (
  <svg {...P}>
    <polygon points="50,32 78,46 78,72 50,86 22,72 22,46" strokeWidth="2" />
    <circle cx="50" cy="58" r="14" strokeWidth="1.4" />
    <line x1="78" y1="46" x2="92" y2="38" strokeWidth="2" />
    <circle cx="98" cy="34" r="6" strokeWidth="2" />
    <text x="92" y="38" fontSize="9" fontWeight="700" stroke="none" fill="currentColor">OH</text>
  </svg>
);

export const HaloalkanesHaloarenes = () => (
  <svg {...P}>
    <line x1="14" y1="64" x2="34" y2="56" strokeWidth="2" />
    <line x1="34" y1="56" x2="54" y2="64" strokeWidth="2" />
    <line x1="54" y1="64" x2="74" y2="56" strokeWidth="2" />
    <circle cx="14" cy="64" r="3" fill="currentColor" />
    <circle cx="34" cy="56" r="3" fill="currentColor" />
    <circle cx="54" cy="64" r="3" fill="currentColor" />
    <circle cx="74" cy="56" r="3" fill="currentColor" />
    <line x1="74" y1="56" x2="94" y2="44" strokeWidth="2" />
    <circle cx="100" cy="40" r="8" strokeWidth="2" />
    <text x="94" y="44" fontSize="9" fontWeight="700" stroke="none" fill="currentColor">Cl</text>
  </svg>
);

export const ChemicalKinetics = () => (
  <svg {...P}>
    <line x1="14" y1="100" x2="106" y2="100" strokeWidth="1.5" />
    <line x1="14" y1="20" x2="14" y2="100" strokeWidth="1.5" />
    <path d="M18 32 C 30 32, 36 92, 60 96 S 90 100, 102 100" strokeWidth="2" />
    <circle cx="30" cy="56" r="2.5" fill="currentColor" />
    <circle cx="46" cy="80" r="2.5" fill="currentColor" />
    <circle cx="64" cy="92" r="2.5" fill="currentColor" />
  </svg>
);

export const PBlockElementsXii = () => (
  <svg {...P}>
    <rect x="20" y="22" width="80" height="76" strokeWidth="1.4" />
    {[30,40,50,60,70,80,90].map(y => <line key={y} x1="20" y1={y+2} x2="100" y2={y+2} strokeWidth="0.5" opacity="0.4"/>)}
    {[30,40,50,60,70,80,90].map(x => <line key={x} x1={x} y1="22" x2={x} y2="98" strokeWidth="0.5" opacity="0.4"/>)}
    <rect x="80" y="22" width="20" height="76" fill="currentColor" opacity="0.3" />
    <rect x="80" y="22" width="20" height="76" strokeWidth="2" />
    <text x="84" y="64" fontSize="14" fontWeight="700" stroke="none" fill="currentColor">P</text>
  </svg>
);

export const Amines = () => (
  <svg {...P}>
    <circle cx="60" cy="60" r="8" strokeWidth="2" />
    <text x="55" y="64" fontSize="11" fontWeight="700" stroke="none" fill="currentColor">N</text>
    <line x1="60" y1="52" x2="60" y2="32" strokeWidth="2" />
    <circle cx="60" cy="26" r="4" strokeWidth="2" />
    <line x1="68" y1="60" x2="92" y2="60" strokeWidth="2" />
    <circle cx="98" cy="60" r="4" strokeWidth="2" />
    <line x1="52" y1="60" x2="28" y2="60" strokeWidth="2" />
    <circle cx="22" cy="60" r="4" strokeWidth="2" />
  </svg>
);

export const DFBlockElements = () => (
  <svg {...P}>
    <rect x="20" y="22" width="80" height="56" strokeWidth="1.4" />
    {[32,42,52,62,72].map(y => <line key={y} x1="20" y1={y} x2="100" y2={y} strokeWidth="0.5" opacity="0.4"/>)}
    {[30,40,50,60,70,80,90].map(x => <line key={x} x1={x} y1="22" x2={x} y2="78" strokeWidth="0.5" opacity="0.4"/>)}
    <rect x="40" y="32" width="40" height="20" fill="currentColor" opacity="0.4" />
    <rect x="40" y="32" width="40" height="20" strokeWidth="1.5" />
    <text x="56" y="46" fontSize="10" fontWeight="700" stroke="none" fill="currentColor">d</text>
    <rect x="20" y="86" width="80" height="14" strokeWidth="1.5" fill="currentColor" opacity="0.3" />
    <rect x="20" y="86" width="80" height="14" strokeWidth="1.5" />
    <text x="56" y="98" fontSize="10" fontWeight="700" stroke="none" fill="currentColor">f</text>
  </svg>
);

export const IsolationOfElements = () => (
  <svg {...P}>
    <path d="M30 90 L30 50 Q 30 30, 60 30 Q 90 30, 90 50 L90 90 Z" strokeWidth="2" />
    <line x1="30" y1="50" x2="90" y2="50" strokeWidth="1.5" />
    <path d="M44 70 Q 50 60, 60 70 Q 70 80, 76 70" strokeWidth="2" />
    <line x1="50" y1="20" x2="50" y2="10" strokeWidth="1.5" />
    <line x1="60" y1="22" x2="60" y2="6" strokeWidth="1.5" />
    <line x1="70" y1="20" x2="70" y2="10" strokeWidth="1.5" />
    <rect x="20" y="90" width="80" height="14" strokeWidth="2" />
  </svg>
);

export const PrinciplesPracticalChemistry = () => (
  <svg {...P}>
    <path d="M40 20 L40 50 L26 92 Q 26 100, 36 100 L84 100 Q 94 100, 94 92 L80 50 L80 20" strokeWidth="2" />
    <line x1="34" y1="20" x2="86" y2="20" strokeWidth="2" />
    <path d="M30 80 Q 60 76, 90 80" strokeWidth="1" />
    <rect x="55" y="32" width="10" height="36" strokeWidth="1.5" />
    <circle cx="60" cy="74" r="5" strokeWidth="1.5" fill="currentColor" />
  </svg>
);

export const PracticalOrganicChemistry = () => (
  <svg {...P}>
    <line x1="50" y1="14" x2="70" y2="14" strokeWidth="2" />
    <line x1="58" y1="14" x2="58" y2="42" strokeWidth="2" />
    <line x1="62" y1="14" x2="62" y2="42" strokeWidth="2" />
    <circle cx="60" cy="68" r="26" strokeWidth="2" />
    <line x1="50" y1="42" x2="70" y2="42" strokeWidth="2" />
    <path d="M44 76 Q 60 70, 76 76" strokeWidth="1.4" />
    <path d="M44 84 Q 60 78, 76 84" strokeWidth="1" />
  </svg>
);

export const Equilibrium = () => (
  <svg {...P}>
    <line x1="20" y1="56" x2="84" y2="56" strokeWidth="2" />
    <polygon points="78,52 88,56 78,60" fill="currentColor" />
    <line x1="36" y1="68" x2="100" y2="68" strokeWidth="2" />
    <polygon points="42,64 32,68 42,72" fill="currentColor" />
    <text x="14" y="42" fontSize="10" fontWeight="700" stroke="none" fill="currentColor">A</text>
    <text x="98" y="42" fontSize="10" fontWeight="700" stroke="none" fill="currentColor">B</text>
  </svg>
);

export const PBlockElements = () => (
  <svg {...P}>
    <rect x="20" y="22" width="80" height="76" strokeWidth="1.4" />
    {[30,40,50,60,70,80,90].map(y => <line key={y} x1="20" y1={y+2} x2="100" y2={y+2} strokeWidth="0.5" opacity="0.4"/>)}
    {[30,40,50,60,70,80,90].map(x => <line key={x} x1={x} y1="22" x2={x} y2="98" strokeWidth="0.5" opacity="0.4"/>)}
    <rect x="80" y="42" width="20" height="56" fill="currentColor" opacity="0.3" />
    <rect x="80" y="42" width="20" height="56" strokeWidth="2" />
    <text x="84" y="74" fontSize="14" fontWeight="700" stroke="none" fill="currentColor">P</text>
  </svg>
);

export const EnvironmentalChemistry = () => (
  <svg {...P}>
    <circle cx="50" cy="80" r="22" strokeWidth="2" />
    <path d="M28 80 Q 38 72, 50 80 Q 62 90, 72 80" strokeWidth="1" />
    <path d="M36 90 Q 50 84, 64 90" strokeWidth="1" />
    <path d="M70 38 Q 76 26, 86 30 Q 96 34, 92 46 Q 100 50, 96 60 Q 90 66, 80 60 Q 76 64, 70 58 Q 66 50, 70 44 Z" strokeWidth="1.5" />
    <line x1="60" y1="60" x2="68" y2="50" strokeWidth="1" />
  </svg>
);

export const StatesOfMatter = () => (
  <svg {...P}>
    <rect x="14" y="40" width="28" height="40" strokeWidth="2" />
    <rect x="46" y="40" width="28" height="40" strokeWidth="2" />
    <rect x="78" y="40" width="28" height="40" strokeWidth="2" />
    {[[20,50],[28,50],[36,50],[20,60],[28,60],[36,60],[20,70],[28,70],[36,70]].map(([cx,cy],i) => (
      <circle key={i} cx={cx} cy={cy} r="2" fill="currentColor" />
    ))}
    {[[52,52],[62,58],[68,52],[54,68],[64,72],[70,64]].map(([cx,cy],i) => (
      <circle key={i} cx={cx} cy={cy} r="2" fill="currentColor" />
    ))}
    {[[84,46],[96,52],[88,60],[100,64],[82,72],[94,76]].map(([cx,cy],i) => (
      <circle key={i} cx={cx} cy={cy} r="1.6" fill="currentColor" />
    ))}
    <text x="22" y="96" fontSize="9" fontWeight="700" stroke="none" fill="currentColor">S</text>
    <text x="56" y="96" fontSize="9" fontWeight="700" stroke="none" fill="currentColor">L</text>
    <text x="88" y="96" fontSize="9" fontWeight="700" stroke="none" fill="currentColor">G</text>
  </svg>
);

export const SBlockElements = () => (
  <svg {...P}>
    <rect x="20" y="22" width="80" height="76" strokeWidth="1.4" />
    {[30,40,50,60,70,80,90].map(y => <line key={y} x1="20" y1={y+2} x2="100" y2={y+2} strokeWidth="0.5" opacity="0.4"/>)}
    {[30,40,50,60,70,80,90].map(x => <line key={x} x1={x} y1="22" x2={x} y2="98" strokeWidth="0.5" opacity="0.4"/>)}
    <rect x="20" y="22" width="20" height="76" fill="currentColor" opacity="0.3" />
    <rect x="20" y="22" width="20" height="76" strokeWidth="2" />
    <text x="24" y="64" fontSize="14" fontWeight="700" stroke="none" fill="currentColor">S</text>
  </svg>
);

export const StructureOfAtom = () => (
  <svg {...P}>
    <circle cx="60" cy="60" r="6" fill="currentColor" />
    <ellipse cx="60" cy="60" rx="38" ry="14" strokeWidth="1.5" transform="rotate(-30 60 60)" />
    <ellipse cx="60" cy="60" rx="38" ry="14" strokeWidth="1.5" transform="rotate(30 60 60)" />
    <ellipse cx="60" cy="60" rx="38" ry="14" strokeWidth="1.5" transform="rotate(90 60 60)" />
    <circle cx="92" cy="44" r="3" fill="currentColor" />
    <circle cx="28" cy="76" r="3" fill="currentColor" />
    <circle cx="44" cy="28" r="3" fill="currentColor" />
  </svg>
);

export const Hydrogen = () => (
  <svg {...P}>
    <circle cx="60" cy="60" r="34" strokeWidth="2" />
    <text x="48" y="70" fontSize="32" fontWeight="700" stroke="none" fill="currentColor">H</text>
    <circle cx="60" cy="60" r="3" fill="currentColor" opacity="0.5" />
  </svg>
);

export const OrganicChemistryBasics = () => (
  <svg {...P}>
    <line x1="14" y1="76" x2="30" y2="48" strokeWidth="2" />
    <line x1="30" y1="48" x2="46" y2="76" strokeWidth="2" />
    <line x1="46" y1="76" x2="62" y2="48" strokeWidth="2" />
    <line x1="62" y1="48" x2="78" y2="76" strokeWidth="2" />
    <line x1="78" y1="76" x2="94" y2="48" strokeWidth="2" />
    <line x1="94" y1="48" x2="106" y2="68" strokeWidth="2" />
    {[[14,76],[30,48],[46,76],[62,48],[78,76],[94,48]].map(([cx,cy],i) => (
      <circle key={i} cx={cx} cy={cy} r="3" fill="currentColor" />
    ))}
    <line x1="14" y1="76" x2="14" y2="92" strokeWidth="1.5" />
    <line x1="46" y1="76" x2="46" y2="92" strokeWidth="1.5" />
    <line x1="78" y1="76" x2="78" y2="92" strokeWidth="1.5" />
  </svg>
);

export const RedoxReactions = () => (
  <svg {...P}>
    <circle cx="32" cy="60" r="14" strokeWidth="2" />
    <text x="22" y="64" fontSize="10" fontWeight="700" stroke="none" fill="currentColor">A</text>
    <circle cx="88" cy="60" r="14" strokeWidth="2" />
    <text x="78" y="64" fontSize="10" fontWeight="700" stroke="none" fill="currentColor">B</text>
    <line x1="46" y1="50" x2="74" y2="50" strokeWidth="1.5" />
    <polygon points="68,46 76,50 68,54" fill="currentColor" />
    <text x="54" y="44" fontSize="8" fontWeight="700" stroke="none" fill="currentColor">e−</text>
    <line x1="74" y1="72" x2="46" y2="72" strokeWidth="1.5" strokeDasharray="3 3" />
  </svg>
);

export const ClassificationPeriodicity = () => (
  <svg {...P}>
    <rect x="14" y="22" width="92" height="76" strokeWidth="1.4" />
    {[32,42,52,62,72,82].map(y => <line key={y} x1="14" y1={y+2} x2="106" y2={y+2} strokeWidth="0.5" opacity="0.5"/>)}
    {[24,34,44,54,64,74,84,94].map(x => <line key={x} x1={x} y1="22" x2={x} y2="98" strokeWidth="0.5" opacity="0.5"/>)}
    <line x1="14" y1="34" x2="100" y2="84" strokeWidth="2" />
    <polygon points="96,80 106,86 98,90" fill="currentColor" />
  </svg>
);

export const SomeBasicConcepts = () => (
  <svg {...P}>
    <circle cx="36" cy="60" r="14" strokeWidth="2" />
    <text x="28" y="64" fontSize="11" fontWeight="700" stroke="none" fill="currentColor">H₂</text>
    <line x1="50" y1="56" x2="64" y2="56" strokeWidth="2" />
    <line x1="50" y1="64" x2="64" y2="64" strokeWidth="2" />
    <polygon points="58,52 70,60 58,68" fill="currentColor" />
    <circle cx="86" cy="60" r="14" strokeWidth="2" />
    <text x="76" y="64" fontSize="11" fontWeight="700" stroke="none" fill="currentColor">O₂</text>
  </svg>
);

export const ChemicalBonding = () => (
  <svg {...P}>
    <circle cx="60" cy="58" r="10" fill="currentColor" />
    <text x="55" y="62" fontSize="10" fontWeight="700" stroke="none" fill="white">O</text>
    <circle cx="28" cy="80" r="8" strokeWidth="2" />
    <text x="22" y="84" fontSize="9" fontWeight="700" stroke="none" fill="currentColor">H</text>
    <circle cx="92" cy="80" r="8" strokeWidth="2" />
    <text x="86" y="84" fontSize="9" fontWeight="700" stroke="none" fill="currentColor">H</text>
    <line x1="34" y1="74" x2="52" y2="62" strokeWidth="2" />
    <line x1="86" y1="74" x2="68" y2="62" strokeWidth="2" />
  </svg>
);

// ───────────────────────────────────────────────────────────────────────────
// Biology (38)
// ───────────────────────────────────────────────────────────────────────────

export const MolecularBasisOfInheritance = () => (
  <svg {...P}>
    <path d="M40 14 C 64 30, 64 50, 40 64 C 64 78, 64 98, 40 110" strokeWidth="2" />
    <path d="M80 14 C 56 30, 56 50, 80 64 C 56 78, 56 98, 80 110" strokeWidth="2" />
    <line x1="48" y1="20" x2="72" y2="20" strokeWidth="1" />
    <line x1="56" y1="32" x2="64" y2="32" strokeWidth="1" />
    <line x1="48" y1="48" x2="72" y2="48" strokeWidth="1" />
    <line x1="48" y1="62" x2="72" y2="62" strokeWidth="1" />
    <line x1="56" y1="76" x2="64" y2="76" strokeWidth="1" />
    <line x1="48" y1="92" x2="72" y2="92" strokeWidth="1" />
    <line x1="48" y1="106" x2="72" y2="106" strokeWidth="1" />
  </svg>
);

export const Photosynthesis = () => (
  <svg {...P}>
    <circle cx="30" cy="30" r="10" strokeWidth="1.5" />
    <line x1="30" y1="12" x2="30" y2="17" strokeWidth="1.5" />
    <line x1="30" y1="43" x2="30" y2="48" strokeWidth="1.5" />
    <line x1="12" y1="30" x2="17" y2="30" strokeWidth="1.5" />
    <line x1="43" y1="30" x2="48" y2="30" strokeWidth="1.5" />
    <line x1="18" y1="18" x2="22" y2="22" strokeWidth="1.5" />
    <line x1="42" y1="18" x2="38" y2="22" strokeWidth="1.5" />
    <line x1="18" y1="42" x2="22" y2="38" strokeWidth="1.5" />
    <line x1="42" y1="42" x2="38" y2="38" strokeWidth="1.5" />
    <path d="M62 96 C 50 76, 76 46, 102 54 C 108 78, 88 102, 62 96 Z" strokeWidth="2" />
    <path d="M62 96 Q 80 80, 102 54" strokeWidth="1" />
    <line x1="74" y1="84" x2="80" y2="88" strokeWidth="1" />
    <line x1="86" y1="72" x2="92" y2="76" strokeWidth="1" />
    <line x1="92" y1="62" x2="98" y2="64" strokeWidth="1" />
  </svg>
);

export const Ecosystem = () => (
  <svg {...P}>
    <polygon points="60,18 76,40 44,40" strokeWidth="2" />
    <polygon points="42,42 78,42 88,66 32,66" strokeWidth="2" />
    <polygon points="29,68 91,68 104,96 16,96" strokeWidth="2" />
    <circle cx="60" cy="29" r="2" fill="currentColor" />
    <circle cx="50" cy="54" r="2" fill="currentColor" />
    <circle cx="70" cy="54" r="2" fill="currentColor" />
    <circle cx="40" cy="82" r="2" fill="currentColor" />
    <circle cx="60" cy="82" r="2" fill="currentColor" />
    <circle cx="80" cy="82" r="2" fill="currentColor" />
  </svg>
);

export const FoodProductionStrategies = () => (
  <svg {...P}>
    <line x1="40" y1="100" x2="40" y2="40" strokeWidth="2" />
    <line x1="60" y1="100" x2="60" y2="34" strokeWidth="2" />
    <line x1="80" y1="100" x2="80" y2="40" strokeWidth="2" />
    {[42,52,62,72].map(y => <path key={`a${y}`} d={`M40 ${y} L32 ${y-6}`} strokeWidth="1.4"/>)}
    {[42,52,62,72].map(y => <path key={`b${y}`} d={`M40 ${y} L48 ${y-6}`} strokeWidth="1.4"/>)}
    {[36,46,56,66].map(y => <path key={`c${y}`} d={`M60 ${y} L52 ${y-6}`} strokeWidth="1.4"/>)}
    {[36,46,56,66].map(y => <path key={`d${y}`} d={`M60 ${y} L68 ${y-6}`} strokeWidth="1.4"/>)}
    {[42,52,62,72].map(y => <path key={`e${y}`} d={`M80 ${y} L72 ${y-6}`} strokeWidth="1.4"/>)}
    {[42,52,62,72].map(y => <path key={`f${y}`} d={`M80 ${y} L88 ${y-6}`} strokeWidth="1.4"/>)}
    <line x1="14" y1="100" x2="106" y2="100" strokeWidth="2" />
  </svg>
);

export const EnvironmentalIssues = () => (
  <svg {...P}>
    <rect x="34" y="60" width="32" height="40" strokeWidth="2" />
    <polygon points="30,60 70,60 60,40 40,40" strokeWidth="2" />
    <line x1="50" y1="40" x2="44" y2="20" strokeWidth="2" />
    <path d="M40 20 Q 36 10, 46 8 Q 56 6, 56 18 Q 64 18, 62 26 Q 70 26, 66 36 Q 56 36, 50 32" strokeWidth="1.5" />
    <line x1="78" y1="86" x2="92" y2="86" strokeWidth="1.5" />
    <line x1="84" y1="80" x2="98" y2="80" strokeWidth="1.5" />
  </svg>
);

export const BiodiversityConservation = () => (
  <svg {...P}>
    <line x1="60" y1="60" x2="60" y2="100" strokeWidth="2" />
    <ellipse cx="60" cy="48" rx="36" ry="34" strokeWidth="2" />
    <circle cx="40" cy="40" r="4" fill="currentColor" />
    <circle cx="76" cy="32" r="4" fill="currentColor" />
    <circle cx="52" cy="62" r="4" fill="currentColor" />
    <circle cx="80" cy="58" r="4" fill="currentColor" />
    <circle cx="36" cy="64" r="4" fill="currentColor" />
    <circle cx="62" cy="20" r="4" fill="currentColor" />
  </svg>
);

export const OrganismsPopulations = () => (
  <svg {...P}>
    <line x1="14" y1="100" x2="106" y2="100" strokeWidth="1.5" />
    <line x1="14" y1="20" x2="14" y2="100" strokeWidth="1.5" />
    <path d="M14 96 C 30 92, 36 78, 50 60 C 60 48, 78 36, 100 28" strokeWidth="2" />
    <line x1="50" y1="22" x2="106" y2="22" strokeWidth="1" strokeDasharray="3 3" />
    <text x="80" y="20" fontSize="9" fontWeight="700" stroke="none" fill="currentColor">K</text>
  </svg>
);

export const MicrobesHumanWelfare = () => (
  <svg {...P}>
    <ellipse cx="60" cy="60" rx="32" ry="22" strokeWidth="2" />
    <line x1="36" y1="46" x2="20" y2="34" strokeWidth="1.5" />
    <line x1="36" y1="74" x2="20" y2="86" strokeWidth="1.5" />
    <line x1="84" y1="46" x2="100" y2="34" strokeWidth="1.5" />
    <line x1="84" y1="74" x2="100" y2="86" strokeWidth="1.5" />
    <circle cx="20" cy="34" r="3" fill="currentColor" />
    <circle cx="20" cy="86" r="3" fill="currentColor" />
    <circle cx="100" cy="34" r="3" fill="currentColor" />
    <circle cx="100" cy="86" r="3" fill="currentColor" />
    <circle cx="48" cy="56" r="3" fill="currentColor" />
    <circle cx="72" cy="64" r="3" fill="currentColor" />
  </svg>
);

export const ReproductionInOrganisms = () => (
  <svg {...P}>
    <circle cx="30" cy="60" r="20" strokeWidth="2" />
    <circle cx="90" cy="60" r="20" strokeWidth="2" />
    <line x1="50" y1="60" x2="70" y2="60" strokeWidth="1" strokeDasharray="2 2" />
    <line x1="30" y1="50" x2="30" y2="70" strokeWidth="1" />
    <line x1="90" y1="50" x2="90" y2="70" strokeWidth="1" />
    <circle cx="30" cy="56" r="2" fill="currentColor" />
    <circle cx="30" cy="64" r="2" fill="currentColor" />
    <circle cx="90" cy="56" r="2" fill="currentColor" />
    <circle cx="90" cy="64" r="2" fill="currentColor" />
  </svg>
);

export const InheritanceAndVariation = () => (
  <svg {...P}>
    <rect x="32" y="32" width="56" height="56" strokeWidth="2" />
    <line x1="32" y1="60" x2="88" y2="60" strokeWidth="1.5" />
    <line x1="60" y1="32" x2="60" y2="88" strokeWidth="1.5" />
    <text x="42" y="52" fontSize="11" fontWeight="700" stroke="none" fill="currentColor">AA</text>
    <text x="68" y="52" fontSize="11" fontWeight="700" stroke="none" fill="currentColor">Aa</text>
    <text x="42" y="80" fontSize="11" fontWeight="700" stroke="none" fill="currentColor">Aa</text>
    <text x="68" y="80" fontSize="11" fontWeight="700" stroke="none" fill="currentColor">aa</text>
    <text x="40" y="26" fontSize="9" fontWeight="700" stroke="none" fill="currentColor">A</text>
    <text x="76" y="26" fontSize="9" fontWeight="700" stroke="none" fill="currentColor">a</text>
    <text x="22" y="54" fontSize="9" fontWeight="700" stroke="none" fill="currentColor">A</text>
    <text x="22" y="82" fontSize="9" fontWeight="700" stroke="none" fill="currentColor">a</text>
  </svg>
);

export const SexualReproductionFloweringPlants = () => (
  <svg {...P}>
    <line x1="60" y1="60" x2="60" y2="100" strokeWidth="2" />
    <ellipse cx="60" cy="40" rx="10" ry="20" strokeWidth="2" />
    <ellipse cx="60" cy="40" rx="20" ry="10" strokeWidth="2" />
    <ellipse cx="60" cy="40" rx="14" ry="14" strokeWidth="2" transform="rotate(45 60 40)" />
    <circle cx="60" cy="40" r="6" fill="currentColor" />
    <line x1="60" y1="74" x2="40" y2="86" strokeWidth="1.5" />
    <line x1="60" y1="74" x2="80" y2="86" strokeWidth="1.5" />
    <ellipse cx="40" cy="86" rx="6" ry="3" transform="rotate(-30 40 86)" strokeWidth="1.5" />
    <ellipse cx="80" cy="86" rx="6" ry="3" transform="rotate(30 80 86)" strokeWidth="1.5" />
  </svg>
);

export const HumanReproduction = () => (
  <svg {...P}>
    <circle cx="46" cy="60" r="22" strokeWidth="2" />
    <circle cx="46" cy="60" r="6" fill="currentColor" />
    <circle cx="86" cy="60" r="6" fill="currentColor" />
    <path d="M92 60 Q 100 50, 96 40" strokeWidth="1.5" />
    <path d="M92 60 Q 102 70, 98 80" strokeWidth="1.5" />
    <path d="M92 60 Q 110 60, 106 60" strokeWidth="1.5" />
  </svg>
);

export const ReproductiveHealth = () => (
  <svg {...P}>
    <path d="M60 100 C 38 86, 22 70, 22 50 C 22 36, 32 26, 46 26 C 54 26, 60 32, 60 38 C 60 32, 66 26, 74 26 C 88 26, 98 36, 98 50 C 98 70, 82 86, 60 100 Z" strokeWidth="2" />
    <line x1="48" y1="56" x2="72" y2="56" strokeWidth="2" />
    <line x1="60" y1="44" x2="60" y2="68" strokeWidth="2" />
  </svg>
);

export const BiotechnologyPrinciples = () => (
  <svg {...P}>
    <path d="M30 30 C 50 38, 50 52, 30 60 C 50 68, 50 82, 30 90" strokeWidth="2" />
    <path d="M70 30 C 50 38, 50 52, 70 60 C 50 68, 50 82, 70 90" strokeWidth="2" />
    <line x1="38" y1="36" x2="62" y2="36" strokeWidth="1" />
    <line x1="40" y1="48" x2="60" y2="48" strokeWidth="1" />
    <line x1="38" y1="60" x2="62" y2="60" strokeWidth="1" />
    <line x1="40" y1="72" x2="60" y2="72" strokeWidth="1" />
    <line x1="80" y1="50" x2="106" y2="50" strokeWidth="1.5" />
    <polygon points="98,46 108,50 98,54" fill="currentColor" />
    <path d="M84 70 L94 60 L94 80 Z" strokeWidth="1.5" />
    <path d="M104 70 L94 60 L94 80 Z" strokeWidth="1.5" />
  </svg>
);

export const FoodProductionZoology = () => (
  <svg {...P}>
    <ellipse cx="62" cy="64" rx="34" ry="20" strokeWidth="2" />
    <circle cx="92" cy="56" r="10" strokeWidth="2" />
    <line x1="34" y1="80" x2="34" y2="100" strokeWidth="2" />
    <line x1="50" y1="82" x2="50" y2="100" strokeWidth="2" />
    <line x1="74" y1="82" x2="74" y2="100" strokeWidth="2" />
    <line x1="90" y1="78" x2="90" y2="100" strokeWidth="2" />
    <line x1="86" y1="50" x2="80" y2="42" strokeWidth="1.5" />
    <line x1="94" y1="48" x2="88" y2="40" strokeWidth="1.5" />
    <circle cx="96" cy="58" r="1.5" fill="currentColor" />
  </svg>
);

export const Evolution = () => (
  <svg {...P}>
    <line x1="60" y1="100" x2="60" y2="70" strokeWidth="2" />
    <line x1="60" y1="70" x2="40" y2="50" strokeWidth="2" />
    <line x1="60" y1="70" x2="80" y2="50" strokeWidth="2" />
    <line x1="40" y1="50" x2="26" y2="30" strokeWidth="2" />
    <line x1="40" y1="50" x2="50" y2="30" strokeWidth="2" />
    <line x1="80" y1="50" x2="70" y2="30" strokeWidth="2" />
    <line x1="80" y1="50" x2="94" y2="30" strokeWidth="2" />
    <circle cx="26" cy="26" r="4" fill="currentColor" />
    <circle cx="50" cy="26" r="4" fill="currentColor" />
    <circle cx="70" cy="26" r="4" fill="currentColor" />
    <circle cx="94" cy="26" r="4" fill="currentColor" />
  </svg>
);

export const HumanHealthDisease = () => (
  <svg {...P}>
    <path d="M60 96 C 36 80, 22 64, 22 46 C 22 32, 32 24, 44 24 C 52 24, 60 32, 60 38 C 60 32, 68 24, 76 24 C 88 24, 98 32, 98 46 C 98 64, 84 80, 60 96 Z" strokeWidth="2" />
    <rect x="50" y="50" width="20" height="6" fill="currentColor" />
    <rect x="57" y="43" width="6" height="20" fill="currentColor" />
  </svg>
);

export const BiotechnologyApplications = () => (
  <svg {...P}>
    <path d="M22 30 C 36 38, 36 52, 22 60 C 36 68, 36 82, 22 90" strokeWidth="2" />
    <path d="M50 30 C 36 38, 36 52, 50 60 C 36 68, 36 82, 50 90" strokeWidth="2" />
    <line x1="28" y1="36" x2="44" y2="36" strokeWidth="1" />
    <line x1="30" y1="48" x2="42" y2="48" strokeWidth="1" />
    <line x1="28" y1="60" x2="44" y2="60" strokeWidth="1" />
    <line x1="30" y1="72" x2="42" y2="72" strokeWidth="1" />
    <circle cx="86" cy="60" r="14" strokeWidth="2" />
    {[0,60,120,180,240,300].map(deg => {
      const r = (deg * Math.PI)/180; const x = 86+18*Math.cos(r); const y = 60+18*Math.sin(r);
      return <line key={deg} x1={86+12*Math.cos(r)} y1={60+12*Math.sin(r)} x2={x} y2={y} strokeWidth="2"/>;
    })}
    <circle cx="86" cy="60" r="4" fill="currentColor" />
  </svg>
);

export const DigestionAbsorption = () => (
  <svg {...P}>
    <path d="M50 14 L70 14 L70 30 L78 38 L78 50 Q 78 60, 68 64" strokeWidth="2" />
    <path d="M68 64 Q 50 70, 56 80 Q 62 88, 76 84 Q 88 80, 88 92" strokeWidth="2" />
    <path d="M88 92 Q 86 102, 76 100" strokeWidth="2" />
    <line x1="56" y1="22" x2="64" y2="22" strokeWidth="1" />
  </svg>
);

export const BodyFluidsCirculation = () => (
  <svg {...P}>
    <path d="M60 96 C 38 80, 22 64, 22 46 C 22 32, 32 24, 44 24 C 52 24, 60 32, 60 38 C 60 32, 68 24, 76 24 C 88 24, 98 32, 98 46 C 98 64, 82 80, 60 96 Z" strokeWidth="2" />
    <path d="M40 50 L48 50 L52 42 L56 60 L60 46 L64 56 L68 50 L80 50" strokeWidth="1.5" />
  </svg>
);

export const AnimalKingdom = () => (
  <svg {...P}>
    <ellipse cx="32" cy="40" rx="14" ry="10" strokeWidth="1.5" />
    <line x1="22" y1="48" x2="20" y2="56" strokeWidth="1.5" />
    <line x1="42" y1="48" x2="44" y2="56" strokeWidth="1.5" />
    <ellipse cx="86" cy="40" rx="12" ry="8" strokeWidth="1.5" />
    <line x1="98" y1="38" x2="106" y2="34" strokeWidth="1.5" />
    <ellipse cx="60" cy="80" rx="16" ry="10" strokeWidth="1.5" />
    <line x1="48" y1="86" x2="44" y2="96" strokeWidth="1.5" />
    <line x1="56" y1="88" x2="54" y2="98" strokeWidth="1.5" />
    <line x1="64" y1="88" x2="66" y2="98" strokeWidth="1.5" />
    <line x1="72" y1="86" x2="76" y2="96" strokeWidth="1.5" />
    <line x1="76" y1="80" x2="84" y2="76" strokeWidth="1.5" />
  </svg>
);

export const ChemicalCoordinationIntegration = () => (
  <svg {...P}>
    <ellipse cx="40" cy="40" rx="14" ry="10" strokeWidth="2" />
    <line x1="40" y1="50" x2="40" y2="60" strokeWidth="1.5" />
    <line x1="40" y1="60" x2="60" y2="76" strokeWidth="1" strokeDasharray="3 3" />
    <line x1="40" y1="60" x2="80" y2="80" strokeWidth="1" strokeDasharray="3 3" />
    <line x1="40" y1="60" x2="20" y2="80" strokeWidth="1" strokeDasharray="3 3" />
    <circle cx="60" cy="84" r="6" fill="currentColor" />
    <circle cx="80" cy="86" r="6" fill="currentColor" />
    <circle cx="20" cy="86" r="6" fill="currentColor" />
  </svg>
);

export const NeuralControlCoordination = () => (
  <svg {...P}>
    <circle cx="36" cy="48" r="14" strokeWidth="2" />
    <line x1="22" y1="40" x2="14" y2="34" strokeWidth="1.5" />
    <line x1="22" y1="42" x2="10" y2="44" strokeWidth="1.5" />
    <line x1="24" y1="56" x2="14" y2="60" strokeWidth="1.5" />
    <line x1="38" y1="34" x2="40" y2="22" strokeWidth="1.5" />
    <line x1="50" y1="48" x2="100" y2="48" strokeWidth="2" />
    <line x1="100" y1="48" x2="106" y2="42" strokeWidth="1.5" />
    <line x1="100" y1="48" x2="106" y2="54" strokeWidth="1.5" />
    <line x1="100" y1="48" x2="110" y2="48" strokeWidth="1.5" />
    {[58,68,78,88].map(x => <line key={x} x1={x} y1="42" x2={x} y2="54" strokeWidth="0.6"/>)}
  </svg>
);

export const BreathingExchangeOfGases = () => (
  <svg {...P}>
    <line x1="60" y1="14" x2="60" y2="50" strokeWidth="2" />
    <line x1="50" y1="14" x2="70" y2="14" strokeWidth="2" />
    <path d="M60 50 C 30 50, 20 80, 30 96 Q 40 100, 50 96 Q 56 88, 56 70 Z" strokeWidth="2" />
    <path d="M60 50 C 90 50, 100 80, 90 96 Q 80 100, 70 96 Q 64 88, 64 70 Z" strokeWidth="2" />
    <line x1="38" y1="76" x2="46" y2="76" strokeWidth="1" />
    <line x1="40" y1="84" x2="48" y2="84" strokeWidth="1" />
    <line x1="74" y1="76" x2="82" y2="76" strokeWidth="1" />
    <line x1="72" y1="84" x2="80" y2="84" strokeWidth="1" />
  </svg>
);

export const LocomotionMovement = () => (
  <svg {...P}>
    <circle cx="60" cy="22" r="8" strokeWidth="2" />
    <line x1="60" y1="30" x2="58" y2="60" strokeWidth="2" />
    <line x1="58" y1="60" x2="40" y2="86" strokeWidth="2" />
    <line x1="58" y1="60" x2="78" y2="80" strokeWidth="2" />
    <line x1="60" y1="40" x2="78" y2="48" strokeWidth="2" />
    <line x1="60" y1="40" x2="44" y2="32" strokeWidth="2" />
    <line x1="40" y1="86" x2="32" y2="100" strokeWidth="2" />
    <line x1="78" y1="80" x2="92" y2="92" strokeWidth="2" />
  </svg>
);

export const StructuralOrganisationAnimalTissues = () => (
  <svg {...P}>
    {[[28,30],[60,30],[92,30],[44,52],[76,52],[28,74],[60,74],[92,74],[44,96],[76,96]].map(([cx,cy],i) => (
      <g key={i}>
        <circle cx={cx} cy={cy} r="11" strokeWidth="1.5" />
        <circle cx={cx} cy={cy} r="3" fill="currentColor" />
      </g>
    ))}
  </svg>
);

export const ExcretoryProducts = () => (
  <svg {...P}>
    <path d="M40 30 C 30 30, 22 38, 22 56 C 22 80, 32 94, 44 96 C 50 96, 54 90, 52 80 C 50 60, 58 56, 56 42 C 54 34, 48 30, 40 30 Z" strokeWidth="2" />
    <path d="M80 30 C 90 30, 98 38, 98 56 C 98 80, 88 94, 76 96 C 70 96, 66 90, 68 80 C 70 60, 62 56, 64 42 C 66 34, 72 30, 80 30 Z" strokeWidth="2" />
    <line x1="40" y1="56" x2="48" y2="62" strokeWidth="1" />
    <line x1="80" y1="56" x2="72" y2="62" strokeWidth="1" />
  </svg>
);

export const RespirationInPlants = () => (
  <svg {...P}>
    <line x1="60" y1="100" x2="60" y2="50" strokeWidth="2" />
    <path d="M60 76 Q 40 64, 36 50 Q 50 50, 60 70" strokeWidth="2" />
    <path d="M60 76 Q 80 64, 84 50 Q 70 50, 60 70" strokeWidth="2" />
    <path d="M60 60 Q 44 48, 42 32 Q 56 32, 60 54" strokeWidth="2" />
    <path d="M60 60 Q 76 48, 78 32 Q 64 32, 60 54" strokeWidth="2" />
    <line x1="42" y1="22" x2="36" y2="14" strokeWidth="1.5" />
    <polygon points="36,18 32,12 40,14" fill="currentColor" />
    <line x1="78" y1="22" x2="84" y2="14" strokeWidth="1.5" />
    <polygon points="84,18 88,12 80,14" fill="currentColor" />
  </svg>
);

export const CellCycleDivision = () => (
  <svg {...P}>
    <circle cx="60" cy="60" r="32" strokeWidth="2" />
    <line x1="60" y1="60" x2="42" y2="42" strokeWidth="2" />
    <line x1="60" y1="60" x2="78" y2="42" strokeWidth="2" />
    <line x1="60" y1="60" x2="42" y2="78" strokeWidth="2" />
    <line x1="60" y1="60" x2="78" y2="78" strokeWidth="2" />
    <circle cx="42" cy="42" r="3" fill="currentColor" />
    <circle cx="78" cy="42" r="3" fill="currentColor" />
    <circle cx="42" cy="78" r="3" fill="currentColor" />
    <circle cx="78" cy="78" r="3" fill="currentColor" />
    <circle cx="60" cy="60" r="2" fill="currentColor" />
  </svg>
);

export const TheLivingWorld = () => (
  <svg {...P}>
    <line x1="22" y1="100" x2="22" y2="50" strokeWidth="2" />
    <ellipse cx="22" cy="36" rx="10" ry="14" strokeWidth="2" />
    <ellipse cx="60" cy="74" rx="14" ry="10" strokeWidth="2" />
    <line x1="50" y1="76" x2="46" y2="86" strokeWidth="1.5" />
    <line x1="62" y1="80" x2="62" y2="90" strokeWidth="1.5" />
    <line x1="70" y1="76" x2="74" y2="86" strokeWidth="1.5" />
    <circle cx="92" cy="44" r="8" strokeWidth="1.5" />
    <line x1="92" y1="52" x2="92" y2="64" strokeWidth="1.5" />
    <line x1="86" y1="56" x2="98" y2="56" strokeWidth="1.5" />
  </svg>
);

export const PlantGrowthDevelopment = () => (
  <svg {...P}>
    <line x1="22" y1="100" x2="22" y2="80" strokeWidth="2" />
    <path d="M22 86 Q 18 80, 14 82" strokeWidth="2" />
    <path d="M22 86 Q 26 80, 30 82" strokeWidth="2" />
    <line x1="56" y1="100" x2="56" y2="60" strokeWidth="2" />
    <path d="M56 70 Q 48 64, 42 66" strokeWidth="2" />
    <path d="M56 70 Q 64 64, 70 66" strokeWidth="2" />
    <ellipse cx="56" cy="56" rx="6" ry="8" strokeWidth="2" />
    <line x1="92" y1="100" x2="92" y2="40" strokeWidth="2" />
    <ellipse cx="92" cy="36" rx="14" ry="20" strokeWidth="2" />
    <line x1="106" y1="98" x2="14" y2="98" strokeWidth="0.8" />
  </svg>
);

export const BiologicalClassification = () => (
  <svg {...P}>
    <line x1="60" y1="20" x2="60" y2="40" strokeWidth="2" />
    <line x1="34" y1="46" x2="86" y2="46" strokeWidth="2" />
    <line x1="34" y1="46" x2="34" y2="60" strokeWidth="2" />
    <line x1="60" y1="46" x2="60" y2="60" strokeWidth="2" />
    <line x1="86" y1="46" x2="86" y2="60" strokeWidth="2" />
    <line x1="22" y1="66" x2="46" y2="66" strokeWidth="2" />
    <line x1="22" y1="66" x2="22" y2="80" strokeWidth="2" />
    <line x1="46" y1="66" x2="46" y2="80" strokeWidth="2" />
    <line x1="74" y1="66" x2="98" y2="66" strokeWidth="2" />
    <line x1="74" y1="66" x2="74" y2="80" strokeWidth="2" />
    <line x1="98" y1="66" x2="98" y2="80" strokeWidth="2" />
    <line x1="60" y1="66" x2="60" y2="80" strokeWidth="2" />
    <circle cx="60" cy="20" r="3" fill="currentColor" />
    <circle cx="22" cy="84" r="3" fill="currentColor" />
    <circle cx="46" cy="84" r="3" fill="currentColor" />
    <circle cx="60" cy="84" r="3" fill="currentColor" />
    <circle cx="74" cy="84" r="3" fill="currentColor" />
    <circle cx="98" cy="84" r="3" fill="currentColor" />
  </svg>
);

export const MorphologyFloweringPlants = () => (
  <svg {...P}>
    <ellipse cx="60" cy="38" rx="8" ry="14" strokeWidth="2" />
    <ellipse cx="60" cy="38" rx="14" ry="8" strokeWidth="2" />
    <circle cx="60" cy="38" r="5" fill="currentColor" />
    <line x1="60" y1="52" x2="60" y2="100" strokeWidth="2" />
    <path d="M60 70 Q 46 60, 30 64" strokeWidth="2" />
    <path d="M60 78 Q 76 70, 90 76" strokeWidth="2" />
    <ellipse cx="34" cy="62" rx="8" ry="4" transform="rotate(-30 34 62)" strokeWidth="1.5" />
    <ellipse cx="86" cy="74" rx="8" ry="4" transform="rotate(30 86 74)" strokeWidth="1.5" />
  </svg>
);

export const AnatomyFloweringPlants = () => (
  <svg {...P}>
    <circle cx="60" cy="60" r="42" strokeWidth="2" />
    <circle cx="60" cy="60" r="32" strokeWidth="1.5" />
    <circle cx="60" cy="60" r="20" strokeWidth="1.5" />
    <circle cx="60" cy="60" r="6" fill="currentColor" />
    {[0,60,120,180,240,300].map(deg => {
      const r = (deg * Math.PI)/180;
      return <circle key={deg} cx={60+26*Math.cos(r)} cy={60+26*Math.sin(r)} r="3" fill="currentColor"/>;
    })}
  </svg>
);

export const MineralNutrition = () => (
  <svg {...P}>
    <line x1="60" y1="14" x2="60" y2="50" strokeWidth="2" />
    <line x1="14" y1="50" x2="106" y2="50" strokeWidth="1.5" />
    <line x1="60" y1="50" x2="40" y2="80" strokeWidth="2" />
    <line x1="60" y1="50" x2="80" y2="80" strokeWidth="2" />
    <line x1="60" y1="50" x2="60" y2="90" strokeWidth="2" />
    <line x1="40" y1="80" x2="32" y2="98" strokeWidth="1.5" />
    <line x1="40" y1="80" x2="48" y2="98" strokeWidth="1.5" />
    <line x1="80" y1="80" x2="72" y2="98" strokeWidth="1.5" />
    <line x1="80" y1="80" x2="88" y2="98" strokeWidth="1.5" />
    <circle cx="22" cy="68" r="2" fill="currentColor" />
    <circle cx="98" cy="68" r="2" fill="currentColor" />
    <circle cx="30" cy="86" r="2" fill="currentColor" />
    <circle cx="92" cy="84" r="2" fill="currentColor" />
    <circle cx="60" cy="76" r="2" fill="currentColor" />
  </svg>
);

export const PlantKingdom = () => (
  <svg {...P}>
    <line x1="22" y1="100" x2="22" y2="60" strokeWidth="2" />
    <path d="M22 78 Q 8 72, 8 84" strokeWidth="2" />
    <path d="M22 78 Q 36 72, 36 84" strokeWidth="2" />
    <ellipse cx="22" cy="56" rx="10" ry="12" strokeWidth="2" />
    <line x1="58" y1="100" x2="58" y2="50" strokeWidth="2" />
    {[58,68,78,88].map(y => <line key={y} x1="58" y1={y} x2="46" y2={y-10} strokeWidth="1.5"/>)}
    {[58,68,78,88].map(y => <line key={`r${y}`} x1="58" y1={y} x2="70" y2={y-10} strokeWidth="1.5"/>)}
    <line x1="94" y1="100" x2="94" y2="40" strokeWidth="2" />
    <ellipse cx="94" cy="32" rx="14" ry="18" strokeWidth="2" />
  </svg>
);

export const TransportInPlants = () => (
  <svg {...P}>
    <line x1="60" y1="14" x2="60" y2="100" strokeWidth="2" />
    <line x1="46" y1="14" x2="46" y2="100" strokeWidth="2" />
    <line x1="74" y1="14" x2="74" y2="100" strokeWidth="2" />
    {[26,40,54,68,82].map(y => <polygon key={y} points={`52,${y} 56,${y-6} 56,${y+6}`} fill="currentColor"/>)}
    {[26,40,54,68,82].map(y => <polygon key={`r${y}`} points={`68,${y} 64,${y+6} 64,${y-6}`} fill="currentColor"/>)}
  </svg>
);

export const CellUnitOfLife = () => (
  <svg {...P}>
    <ellipse cx="60" cy="60" rx="44" ry="34" strokeWidth="2" />
    <ellipse cx="56" cy="54" rx="14" ry="10" strokeWidth="1.5" />
    <circle cx="56" cy="54" r="4" fill="currentColor" />
    <ellipse cx="86" cy="68" rx="8" ry="5" strokeWidth="1.5" />
    <line x1="80" y1="70" x2="92" y2="68" strokeWidth="0.8" />
    <line x1="80" y1="68" x2="92" y2="70" strokeWidth="0.8" />
    <ellipse cx="32" cy="74" rx="6" ry="4" strokeWidth="1.5" />
    <circle cx="74" cy="80" r="3" fill="currentColor" />
    <circle cx="42" cy="48" r="3" fill="currentColor" />
  </svg>
);

// ───────────────────────────────────────────────────────────────────────────
// Maps
// ───────────────────────────────────────────────────────────────────────────

export const TOPIC_SVGS = {
  // Physics (33)
  "laws-of-motion": LawsOfMotion,
  "electromagnetic-induction": ElectromagneticInduction,
  "ray-optics": RayOptics,
  "oscillations": Oscillations,
  "current-electricity": CurrentElectricity,
  "magnetism-and-matter": MagnetismAndMatter,
  "experimental-physics": ExperimentalPhysics,
  "electric-charges-and-fields": ElectricChargesAndFields,
  "semiconductor-electronics": SemiconductorElectronics,
  "moving-charges-and-magnetism": MovingChargesAndMagnetism,
  "atoms": Atoms,
  "dual-nature-radiation-matter": DualNatureRadiationMatter,
  "nuclei": Nuclei,
  "alternating-current": AlternatingCurrent,
  "electrostatic-potential-capacitance": ElectrostaticPotentialCapacitance,
  "communication-systems": CommunicationSystems,
  "wave-optics": WaveOptics,
  "electromagnetic-waves": ElectromagneticWaves,
  "motion-in-a-plane": MotionInAPlane,
  "circular-motion": CircularMotion,
  "kinetic-theory": KineticTheory,
  "physical-world": PhysicalWorld,
  "mechanical-properties-solids": MechanicalPropertiesSolids,
  "mechanical-properties-fluids": MechanicalPropertiesFluids,
  "rotational-motion": RotationalMotion,
  "waves": Waves,
  "motion-in-straight-line": MotionInStraightLine,
  "thermal-properties-of-matter": ThermalPropertiesOfMatter,
  "units-and-measurements": UnitsAndMeasurements,
  "gravitation": Gravitation,
  "center-of-mass": CenterOfMass,
  "mathematical-tools-and-vectors": MathematicalToolsVectors,
  "work-energy-power": WorkEnergyPower,
  // Chemistry (33)
  "hydrocarbons": Hydrocarbons,
  "thermodynamics": Thermodynamics,
  "the-solid-state": SolidState,
  "coordination-compounds": CoordinationCompounds,
  "solutions": Solutions,
  "surface-chemistry": SurfaceChemistry,
  "chemistry-everyday-life": ChemistryEverydayLife,
  "polymers": Polymers,
  "electrochemistry": Electrochemistry,
  "biomolecules": Biomolecules,
  "principles-qualitative-analysis": PrinciplesQualitativeAnalysis,
  "aldehydes-ketones-carboxylic": AldehydesKetonesCarboxylic,
  "alcohols-phenols-ethers": AlcoholsPhenolsEthers,
  "haloalkanes-haloarenes": HaloalkanesHaloarenes,
  "chemical-kinetics": ChemicalKinetics,
  "p-block-elements-xii": PBlockElementsXii,
  "amines": Amines,
  "d-f-block-elements": DFBlockElements,
  "isolation-of-elements": IsolationOfElements,
  "principles-practical-chemistry": PrinciplesPracticalChemistry,
  "practical-organic-chemistry": PracticalOrganicChemistry,
  "equilibrium": Equilibrium,
  "p-block-elements": PBlockElements,
  "environmental-chemistry": EnvironmentalChemistry,
  "states-of-matter": StatesOfMatter,
  "s-block-elements": SBlockElements,
  "structure-of-atom": StructureOfAtom,
  "hydrogen": Hydrogen,
  "organic-chemistry-basics": OrganicChemistryBasics,
  "redox-reactions": RedoxReactions,
  "classification-periodicity": ClassificationPeriodicity,
  "some-basic-concepts": SomeBasicConcepts,
  "chemical-bonding": ChemicalBonding,
  // Biology (38)
  "molecular-basis-of-inheritance": MolecularBasisOfInheritance,
  "photosynthesis": Photosynthesis,
  "ecosystem": Ecosystem,
  "food-production-strategies": FoodProductionStrategies,
  "environmental-issues": EnvironmentalIssues,
  "biodiversity-conservation": BiodiversityConservation,
  "organisms-populations": OrganismsPopulations,
  "microbes-human-welfare": MicrobesHumanWelfare,
  "reproduction-organisms": ReproductionInOrganisms,
  "inheritance-and-variation": InheritanceAndVariation,
  "sexual-reproduction-flowering-plants": SexualReproductionFloweringPlants,
  "human-reproduction": HumanReproduction,
  "reproductive-health": ReproductiveHealth,
  "biotechnology-principles": BiotechnologyPrinciples,
  "food-production-zoology": FoodProductionZoology,
  "evolution": Evolution,
  "human-health-and-disease": HumanHealthDisease,
  "biotechnology-applications": BiotechnologyApplications,
  "digestion-absorption": DigestionAbsorption,
  "body-fluids-circulation": BodyFluidsCirculation,
  "animal-kingdom": AnimalKingdom,
  "chemical-coordination-integration": ChemicalCoordinationIntegration,
  "neural-control-coordination": NeuralControlCoordination,
  "breathing-exchange-of-gases": BreathingExchangeOfGases,
  "locomotion-movement": LocomotionMovement,
  "structural-organisation-animal-tissues": StructuralOrganisationAnimalTissues,
  "excretory-products": ExcretoryProducts,
  "respiration-in-plants": RespirationInPlants,
  "cell-cycle-division": CellCycleDivision,
  "the-living-world": TheLivingWorld,
  "plant-growth-development": PlantGrowthDevelopment,
  "biological-classification": BiologicalClassification,
  "morphology-flowering-plants": MorphologyFloweringPlants,
  "anatomy-flowering-plants": AnatomyFloweringPlants,
  "mineral-nutrition": MineralNutrition,
  "plant-kingdom": PlantKingdom,
  "transport-in-plants": TransportInPlants,
  "cell-unit-of-life": CellUnitOfLife,
};

export const TOPIC_META = {
  // Physics
  "laws-of-motion":                       { name: "Laws of Motion",                                    subject: "Physics" },
  "electromagnetic-induction":            { name: "Electromagnetic Induction",                         subject: "Physics" },
  "ray-optics":                           { name: "Ray Optics & Optical Instruments",                  subject: "Physics" },
  "oscillations":                         { name: "Oscillations",                                      subject: "Physics" },
  "current-electricity":                  { name: "Current Electricity",                               subject: "Physics" },
  "magnetism-and-matter":                 { name: "Magnetism and Matter",                              subject: "Physics" },
  "experimental-physics":                 { name: "Experimental Physics",                              subject: "Physics" },
  "electric-charges-and-fields":          { name: "Electric Charges and Fields",                       subject: "Physics" },
  "semiconductor-electronics":            { name: "Semiconductor Electronics",                         subject: "Physics" },
  "moving-charges-and-magnetism":         { name: "Moving Charges and Magnetism",                      subject: "Physics" },
  "atoms":                                { name: "Atoms",                                             subject: "Physics" },
  "dual-nature-radiation-matter":         { name: "Dual Nature of Radiation and Matter",               subject: "Physics" },
  "nuclei":                               { name: "Nuclei",                                            subject: "Physics" },
  "alternating-current":                  { name: "Alternating Current",                               subject: "Physics" },
  "electrostatic-potential-capacitance":  { name: "Electrostatic Potential and Capacitance",           subject: "Physics" },
  "communication-systems":                { name: "Communication Systems",                             subject: "Physics" },
  "wave-optics":                          { name: "Wave Optics",                                       subject: "Physics" },
  "electromagnetic-waves":                { name: "Electromagnetic Waves",                             subject: "Physics" },
  "motion-in-a-plane":                    { name: "Motion in a Plane",                                 subject: "Physics" },
  "circular-motion":                      { name: "Circular Motion",                                   subject: "Physics" },
  "kinetic-theory":                       { name: "Kinetic Theory",                                    subject: "Physics" },
  "physical-world":                       { name: "Physical World",                                    subject: "Physics" },
  "mechanical-properties-solids":         { name: "Mechanical Properties of Solids",                   subject: "Physics" },
  "mechanical-properties-fluids":         { name: "Mechanical Properties of Fluids",                   subject: "Physics" },
  "rotational-motion":                    { name: "Rotational Motion",                                 subject: "Physics" },
  "waves":                                { name: "Waves",                                             subject: "Physics" },
  "motion-in-straight-line":              { name: "Motion in a Straight Line",                         subject: "Physics" },
  "thermal-properties-of-matter":         { name: "Thermal Properties of Matter",                      subject: "Physics" },
  "units-and-measurements":               { name: "Units and Measurements",                            subject: "Physics" },
  "gravitation":                          { name: "Gravitation",                                       subject: "Physics" },
  "center-of-mass":                       { name: "Center of Mass and System of Particles",            subject: "Physics" },
  "mathematical-tools-and-vectors":       { name: "Mathematical Tools and Vectors",                    subject: "Physics" },
  "work-energy-power":                    { name: "Work, Energy and Power",                            subject: "Physics" },
  // Chemistry
  "hydrocarbons":                         { name: "Hydrocarbons",                                      subject: "Chemistry" },
  "thermodynamics":                       { name: "Thermodynamics",                                    subject: "Chemistry" },
  "the-solid-state":                      { name: "The Solid State",                                   subject: "Chemistry" },
  "coordination-compounds":               { name: "Coordination Compounds",                            subject: "Chemistry" },
  "solutions":                            { name: "Solutions",                                         subject: "Chemistry" },
  "surface-chemistry":                    { name: "Surface Chemistry",                                 subject: "Chemistry" },
  "chemistry-everyday-life":              { name: "Chemistry in Everyday Life",                        subject: "Chemistry" },
  "polymers":                             { name: "Polymers",                                          subject: "Chemistry" },
  "electrochemistry":                     { name: "Electrochemistry",                                  subject: "Chemistry" },
  "biomolecules":                         { name: "Biomolecules",                                      subject: "Chemistry" },
  "principles-qualitative-analysis":      { name: "Principles of Qualitative Analysis",                subject: "Chemistry" },
  "aldehydes-ketones-carboxylic":         { name: "Aldehydes, Ketones and Carboxylic Acids",           subject: "Chemistry" },
  "alcohols-phenols-ethers":              { name: "Alcohols, Phenols and Ethers",                      subject: "Chemistry" },
  "haloalkanes-haloarenes":               { name: "Haloalkanes and Haloarenes",                        subject: "Chemistry" },
  "chemical-kinetics":                    { name: "Chemical Kinetics",                                 subject: "Chemistry" },
  "p-block-elements-xii":                 { name: "The P-Block Elements (XII)",                        subject: "Chemistry" },
  "amines":                               { name: "Amines",                                            subject: "Chemistry" },
  "d-f-block-elements":                   { name: "The D and F-Block Elements",                        subject: "Chemistry" },
  "isolation-of-elements":                { name: "Isolation of Elements",                             subject: "Chemistry" },
  "principles-practical-chemistry":       { name: "Principles Related to Practical Chemistry",         subject: "Chemistry" },
  "practical-organic-chemistry":          { name: "Practical Organic Chemistry",                       subject: "Chemistry" },
  "equilibrium":                          { name: "Equilibrium",                                       subject: "Chemistry" },
  "p-block-elements":                     { name: "The P-Block Elements",                              subject: "Chemistry" },
  "environmental-chemistry":              { name: "Environmental Chemistry",                           subject: "Chemistry" },
  "states-of-matter":                     { name: "States of Matter",                                  subject: "Chemistry" },
  "s-block-elements":                     { name: "The S-Block Elements",                              subject: "Chemistry" },
  "structure-of-atom":                    { name: "Structure of Atom",                                 subject: "Chemistry" },
  "hydrogen":                             { name: "Hydrogen",                                          subject: "Chemistry" },
  "organic-chemistry-basics":             { name: "Organic Chemistry: Basics & Techniques",            subject: "Chemistry" },
  "redox-reactions":                      { name: "Redox Reactions",                                   subject: "Chemistry" },
  "classification-periodicity":           { name: "Classification & Periodicity",                      subject: "Chemistry" },
  "some-basic-concepts":                  { name: "Some Basic Concepts of Chemistry",                  subject: "Chemistry" },
  "chemical-bonding":                     { name: "Chemical Bonding & Molecular Structure",            subject: "Chemistry" },
  // Biology
  "molecular-basis-of-inheritance":       { name: "Molecular Basis of Inheritance",                    subject: "Biology" },
  "photosynthesis":                       { name: "Photosynthesis in Higher Plants",                   subject: "Biology" },
  "ecosystem":                            { name: "Ecosystem",                                         subject: "Biology" },
  "food-production-strategies":           { name: "Strategies for Enhancement in Food Production",     subject: "Biology" },
  "environmental-issues":                 { name: "Environmental Issues",                              subject: "Biology" },
  "biodiversity-conservation":            { name: "Biodiversity and Conservation",                     subject: "Biology" },
  "organisms-populations":                { name: "Organisms and Populations",                         subject: "Biology" },
  "microbes-human-welfare":               { name: "Microbes in Human Welfare",                         subject: "Biology" },
  "reproduction-organisms":               { name: "Reproduction in Organisms",                         subject: "Biology" },
  "inheritance-and-variation":            { name: "Principles of Inheritance and Variation",           subject: "Biology" },
  "sexual-reproduction-flowering-plants": { name: "Sexual Reproduction in Flowering Plants",           subject: "Biology" },
  "human-reproduction":                   { name: "Human Reproduction",                                subject: "Biology" },
  "reproductive-health":                  { name: "Reproductive Health",                               subject: "Biology" },
  "biotechnology-principles":             { name: "Biotechnology — Principles & Processes",            subject: "Biology" },
  "food-production-zoology":              { name: "Food Production (Zoology Part)",                    subject: "Biology" },
  "evolution":                            { name: "Evolution",                                         subject: "Biology" },
  "human-health-and-disease":             { name: "Human Health and Disease",                          subject: "Biology" },
  "biotechnology-applications":           { name: "Biotechnology and its Applications",                subject: "Biology" },
  "digestion-absorption":                 { name: "Digestion and Absorption",                          subject: "Biology" },
  "body-fluids-circulation":              { name: "Body Fluids and Circulation",                       subject: "Biology" },
  "animal-kingdom":                       { name: "Animal Kingdom",                                    subject: "Biology" },
  "chemical-coordination-integration":    { name: "Chemical Coordination and Integration",             subject: "Biology" },
  "neural-control-coordination":          { name: "Neural Control and Coordination",                   subject: "Biology" },
  "breathing-exchange-of-gases":          { name: "Breathing and Exchange of Gases",                   subject: "Biology" },
  "locomotion-movement":                  { name: "Locomotion and Movement",                           subject: "Biology" },
  "structural-organisation-animal-tissues": { name: "Structural Organisation in Animals (Tissues)",   subject: "Biology" },
  "excretory-products":                   { name: "Excretory Products and their Elimination",          subject: "Biology" },
  "respiration-in-plants":                { name: "Respiration in Plants",                             subject: "Biology" },
  "cell-cycle-division":                  { name: "Cell Cycle and Cell Division",                      subject: "Biology" },
  "the-living-world":                     { name: "The Living World",                                  subject: "Biology" },
  "plant-growth-development":             { name: "Plant Growth and Development",                      subject: "Biology" },
  "biological-classification":            { name: "Biological Classification",                         subject: "Biology" },
  "morphology-flowering-plants":          { name: "Morphology of Flowering Plants",                    subject: "Biology" },
  "anatomy-flowering-plants":             { name: "Anatomy of Flowering Plants",                       subject: "Biology" },
  "mineral-nutrition":                    { name: "Mineral Nutrition",                                 subject: "Biology" },
  "plant-kingdom":                        { name: "Plant Kingdom",                                     subject: "Biology" },
  "transport-in-plants":                  { name: "Transport in Plants",                               subject: "Biology" },
  "cell-unit-of-life":                    { name: "Cell: The Unit of Life",                            subject: "Biology" },
};

export const TOPIC_IDS = Object.keys(TOPIC_SVGS);

import React from 'react';

interface TopologyPreviewSVGProps {
  simId: string;
  className?: string;
}

const SvgBackdrop: React.FC<{ id: string; accent: string }> = ({ id, accent }) => (
  <>
    <defs>
      <radialGradient id={`glow-${id}`} cx="50%" cy="50%" r="60%">
        <stop offset="0%" stopColor={accent} stopOpacity="0.16" />
        <stop offset="100%" stopColor="#070b14" stopOpacity="0" />
      </radialGradient>
      <pattern id={`grid-${id}`} width="16" height="16" patternUnits="userSpaceOnUse">
        <path d="M 16 0 L 0 0 0 16" fill="none" stroke="#1e293b" strokeWidth="0.5" strokeOpacity="0.45" />
      </pattern>
    </defs>
    <rect width="320" height="95" rx="10" fill="#070b14" />
    <rect width="320" height="95" rx="10" fill={`url(#grid-${id})`} />
    <rect width="320" height="95" rx="10" fill={`url(#glow-${id})`} />
    <rect x="0.5" y="0.5" width="319" height="94" rx="9.5" stroke="#1e293b" strokeOpacity="0.8" />
  </>
);

export const TopologyPreviewSVG: React.FC<TopologyPreviewSVGProps> = ({ simId, className = 'w-full h-24' }) => {
  const svgClass = `sld-preview-dark ${className}`;

  switch (simId) {
    case 'foundation-lab':
      return (
        <svg className={svgClass} viewBox="0 0 320 95" fill="none" xmlns="http://www.w3.org/2000/svg">
          <SvgBackdrop id="foundation" accent="#10b981" />

          {/* AC Source */}
          <circle cx="40" cy="46" r="15" stroke="#10b981" strokeWidth="1.8" fill="#0b192c" />
          <path d="M31 46 C 34 38, 38 38, 40 46 C 42 54, 46 54, 49 46" stroke="#34d399" strokeWidth="2" fill="none" />
          <text x="40" y="76" fill="#34d399" fontSize="8.5" fontWeight="bold" textAnchor="middle" fontFamily="monospace">230V AC</text>

          {/* Power Bus */}
          <path d="M55 46 H88" stroke="#10b981" strokeWidth="2" />
          <circle cx="71" cy="46" r="2" fill="#34d399" />

          {/* SCR / Diode Bridge Block */}
          <rect x="88" y="25" width="58" height="42" rx="7" fill="#0f2231" stroke="#10b981" strokeWidth="1.6" />
          <polygon points="106,36 106,56 123,46" fill="#10b981" fillOpacity="0.85" />
          <line x1="123" y1="36" x2="123" y2="56" stroke="#34d399" strokeWidth="2.4" />
          <path d="M112 36 L117 30" stroke="#fbbf24" strokeWidth="1.6" />
          <text x="117" y="80" fill="#cbd5e1" fontSize="8" fontWeight="bold" textAnchor="middle" fontFamily="monospace">SCR / DIODE</text>

          {/* LC Filter */}
          <path d="M146 46 H172" stroke="#34d399" strokeWidth="2" />
          <path d="M172 46 Q 178 34, 184 46 Q 190 34, 196 46 Q 202 34, 208 46" stroke="#34d399" strokeWidth="2.2" fill="none" />
          <text x="190" y="29" fill="#6ee7b7" fontSize="8" fontWeight="bold" textAnchor="middle" fontFamily="monospace">L: 10mH</text>

          <path d="M208 46 H248" stroke="#34d399" strokeWidth="2" />
          {/* Shunt Capacitor */}
          <line x1="228" y1="46" x2="228" y2="58" stroke="#34d399" strokeWidth="1.5" />
          <line x1="220" y1="58" x2="236" y2="58" stroke="#10b981" strokeWidth="2.2" />
          <line x1="220" y1="63" x2="236" y2="63" stroke="#10b981" strokeWidth="2.2" />
          <line x1="228" y1="63" x2="228" y2="74" stroke="#34d399" strokeWidth="1.5" />

          {/* R-L Load */}
          <rect x="248" y="29" width="58" height="34" rx="7" fill="#064e3b" fillOpacity="0.6" stroke="#10b981" strokeWidth="1.5" />
          <text x="277" y="44" fill="#f8fafc" fontSize="9" fontWeight="bold" textAnchor="middle" fontFamily="monospace">R-L LOAD</text>
          <text x="277" y="56" fill="#6ee7b7" fontSize="8" fontWeight="bold" textAnchor="middle" fontFamily="monospace">Vdc: 198V</text>
        </svg>
      );

    case 'single-charger':
      return (
        <svg className={svgClass} viewBox="0 0 320 95" fill="none" xmlns="http://www.w3.org/2000/svg">
          <SvgBackdrop id="single-charger" accent="#f59e0b" />

          {/* 3-Phase AC Infeed */}
          <rect x="14" y="27" width="58" height="40" rx="7" fill="#1c1917" stroke="#f59e0b" strokeWidth="1.6" />
          <text x="43" y="45" fill="#fbbf24" fontSize="9.5" fontWeight="bold" textAnchor="middle" fontFamily="monospace">415V 3Ø</text>
          <text x="43" y="57" fill="#fde68a" fontSize="7.5" textAnchor="middle" fontFamily="monospace">50Hz Mains</text>

          <path d="M72 47 H96" stroke="#f59e0b" strokeWidth="2" />

          {/* 6-Pulse Graetz Bridge */}
          <rect x="96" y="23" width="78" height="48" rx="7" fill="#291a07" stroke="#f59e0b" strokeWidth="1.8" />
          <text x="135" y="43" fill="#f8fafc" fontSize="9.5" fontWeight="bold" textAnchor="middle" fontFamily="monospace">6-PULSE SCR</text>
          <text x="135" y="57" fill="#fbbf24" fontSize="8" fontWeight="bold" textAnchor="middle" fontFamily="monospace">GRAETZ α: 30°</text>

          <path d="M174 47 H200" stroke="#f59e0b" strokeWidth="2" />

          {/* Ripple Filter Choke */}
          <circle cx="215" cy="47" r="14" stroke="#f59e0b" strokeWidth="1.8" fill="#1c1917" />
          <text x="215" y="50" fill="#fbbf24" fontSize="9" fontWeight="bold" textAnchor="middle" fontFamily="monospace">LC</text>

          <path d="M229 47 H252" stroke="#10b981" strokeWidth="2" />

          {/* Battery Bank */}
          <rect x="252" y="24" width="54" height="44" rx="7" fill="#064e3b" fillOpacity="0.6" stroke="#10b981" strokeWidth="1.6" />
          <path d="M263 37 V55 M271 32 V60 M279 37 V55 M287 32 V60" stroke="#34d399" strokeWidth="2.2" />
          <text x="279" y="81" fill="#34d399" fontSize="8.5" fontWeight="bold" textAnchor="middle" fontFamily="monospace">110V DC</text>
        </svg>
      );

    case 'dual-charger':
      return (
        <svg className={svgClass} viewBox="0 0 320 95" fill="none" xmlns="http://www.w3.org/2000/svg">
          <SvgBackdrop id="dual-charger" accent="#eab308" />

          {/* Charger 1A & 1B */}
          <rect x="14" y="15" width="78" height="28" rx="6" fill="#1f1c07" stroke="#eab308" strokeWidth="1.5" />
          <text x="53" y="32" fill="#fef08a" fontSize="8.5" fontWeight="bold" textAnchor="middle" fontFamily="monospace">CHG 1A · 220V</text>

          <rect x="14" y="52" width="78" height="28" rx="6" fill="#1f1c07" stroke="#eab308" strokeWidth="1.5" />
          <text x="53" y="69" fill="#fef08a" fontSize="8.5" fontWeight="bold" textAnchor="middle" fontFamily="monospace">CHG 1B · 220V</text>

          {/* Bus Lines */}
          <path d="M92 29 H136 V40" stroke="#eab308" strokeWidth="2" />
          <path d="M92 66 H136 V54" stroke="#eab308" strokeWidth="2" />

          {/* 52-BC Bus Tie Breaker */}
          <rect x="130" y="37" width="66" height="20" rx="5" fill="#0f172a" stroke="#eab308" strokeWidth="1.8" />
          <text x="163" y="50" fill="#fde047" fontSize="8" fontWeight="bold" textAnchor="middle" fontFamily="monospace">52-BC TIE</text>

          {/* Earth Fault Relay Sensor 64G */}
          <circle cx="163" cy="75" r="9" fill="#1e1b4b" stroke="#818cf8" strokeWidth="1.4" />
          <text x="163" y="78" fill="#c7d2fe" fontSize="7.5" fontWeight="bold" textAnchor="middle" fontFamily="monospace">64G</text>
          <line x1="163" y1="57" x2="163" y2="66" stroke="#818cf8" strokeWidth="1.2" strokeDasharray="2 2" />

          {/* Distribution to Dual Banks */}
          <path d="M196 47 H222 M222 29 H244 M222 66 H244 M222 29 V66" stroke="#10b981" strokeWidth="2" />

          {/* Dual Battery Banks */}
          <rect x="244" y="15" width="64" height="28" rx="6" fill="#064e3b" fillOpacity="0.6" stroke="#10b981" strokeWidth="1.5" />
          <text x="276" y="32" fill="#6ee7b7" fontSize="8.5" fontWeight="bold" textAnchor="middle" fontFamily="monospace">BANK-1 220V</text>

          <rect x="244" y="52" width="64" height="28" rx="6" fill="#064e3b" fillOpacity="0.6" stroke="#10b981" strokeWidth="1.5" />
          <text x="276" y="69" fill="#6ee7b7" fontSize="8.5" fontWeight="bold" textAnchor="middle" fontFamily="monospace">BANK-2 220V</text>
        </svg>
      );

    case 'static-switch':
      return (
        <svg className={svgClass} viewBox="0 0 320 95" fill="none" xmlns="http://www.w3.org/2000/svg">
          <SvgBackdrop id="sts" accent="#f43f5e" />

          {/* Source 1 (UPS Inverter) */}
          <rect x="14" y="16" width="76" height="27" rx="6" fill="#200d17" stroke="#f43f5e" strokeWidth="1.5" />
          <text x="52" y="33" fill="#fda4af" fontSize="8.5" fontWeight="bold" textAnchor="middle" fontFamily="monospace">SRC 1 · INV</text>

          {/* Source 2 (Bypass Grid) */}
          <rect x="14" y="52" width="76" height="27" rx="6" fill="#1c1917" stroke="#f59e0b" strokeWidth="1.5" />
          <text x="52" y="69" fill="#fde68a" fontSize="8.5" fontWeight="bold" textAnchor="middle" fontFamily="monospace">SRC 2 · BYP</text>

          {/* Feed Lines */}
          <path d="M90 30 H134 V42" stroke="#f43f5e" strokeWidth="2" />
          <path d="M90 65 H134 V53" stroke="#f59e0b" strokeWidth="2" />

          {/* Fast Transfer BBM Module <4ms */}
          <rect x="134" y="26" width="98" height="42" rx="7" fill="#1c0711" stroke="#f43f5e" strokeWidth="1.8" />
          <text x="183" y="44" fill="#f8fafc" fontSize="9" fontWeight="bold" textAnchor="middle" fontFamily="monospace">BBM SCR STS</text>
          <text x="183" y="57" fill="#fda4af" fontSize="8" fontWeight="bold" textAnchor="middle" fontFamily="monospace">&lt;4ms TRANSFER</text>

          {/* Output Line to Critical Load */}
          <path d="M232 47 H258" stroke="#10b981" strokeWidth="2" />
          <rect x="258" y="28" width="48" height="38" rx="7" fill="#064e3b" fillOpacity="0.6" stroke="#10b981" strokeWidth="1.6" />
          <text x="282" y="45" fill="#f8fafc" fontSize="9" fontWeight="bold" textAnchor="middle" fontFamily="monospace">CRIT</text>
          <text x="282" y="57" fill="#6ee7b7" fontSize="7.5" fontWeight="bold" textAnchor="middle" fontFamily="monospace">LOAD</text>
        </svg>
      );

    case 'soft-starter':
      return (
        <svg className={svgClass} viewBox="0 0 320 95" fill="none" xmlns="http://www.w3.org/2000/svg">
          <SvgBackdrop id="soft-starter" accent="#14b8a6" />

          {/* 3-Phase 415V Grid Infeed */}
          <rect x="14" y="27" width="60" height="40" rx="7" fill="#042f2e" stroke="#14b8a6" strokeWidth="1.6" />
          <text x="44" y="45" fill="#5eead4" fontSize="9.5" fontWeight="bold" textAnchor="middle" fontFamily="monospace">415V 3Ø</text>
          <text x="44" y="57" fill="#99f6e4" fontSize="7.5" textAnchor="middle" fontFamily="monospace">Mains</text>

          <path d="M74 47 H102" stroke="#14b8a6" strokeWidth="2" />

          {/* Back-to-Back Thyristor Pair */}
          <rect x="102" y="24" width="88" height="46" rx="7" fill="#134e4a" fillOpacity="0.65" stroke="#14b8a6" strokeWidth="1.8" />
          <text x="146" y="43" fill="#f8fafc" fontSize="8.5" fontWeight="bold" textAnchor="middle" fontFamily="monospace">ANTI-PARALLEL</text>
          <text x="146" y="56" fill="#5eead4" fontSize="8" fontWeight="bold" textAnchor="middle" fontFamily="monospace">SCR α: 135°→0°</text>

          {/* Current Limiting Ramp Arrow */}
          <path d="M190 47 H222" stroke="#14b8a6" strokeWidth="2" />
          <polygon points="218,43 227,47 218,51" fill="#2dd4bf" />

          {/* 3-Phase Induction Motor */}
          <circle cx="266" cy="45" r="22" fill="#0f172a" stroke="#14b8a6" strokeWidth="2" />
          <text x="266" y="44" fill="#f8fafc" fontSize="12" fontWeight="bold" textAnchor="middle" fontFamily="monospace">M</text>
          <text x="266" y="56" fill="#5eead4" fontSize="7.5" fontWeight="bold" textAnchor="middle" fontFamily="monospace">3 ~ AC</text>
          <text x="266" y="81" fill="#cbd5e1" fontSize="8" fontWeight="bold" textAnchor="middle" fontFamily="monospace">SOFT RAMP</text>
        </svg>
      );

    case 'harmonics':
      return (
        <svg className={svgClass} viewBox="0 0 320 95" fill="none" xmlns="http://www.w3.org/2000/svg">
          <SvgBackdrop id="harmonics" accent="#8b5cf6" />

          {/* Distorted Non-linear Load */}
          <rect x="14" y="27" width="66" height="40" rx="7" fill="#1e1035" stroke="#8b5cf6" strokeWidth="1.6" />
          <text x="47" y="45" fill="#f8fafc" fontSize="8.5" fontWeight="bold" textAnchor="middle" fontFamily="monospace">VFD LOAD</text>
          <text x="47" y="57" fill="#c4b5fd" fontSize="8" fontWeight="bold" textAnchor="middle" fontFamily="monospace">THDv: 28%</text>

          <path d="M80 47 H112" stroke="#8b5cf6" strokeWidth="2" />

          {/* Active Power Filter (APF) & FFT */}
          <rect x="112" y="21" width="98" height="54" rx="7" fill="#2e1065" stroke="#a78bfa" strokeWidth="1.8" />
          <text x="161" y="36" fill="#f8fafc" fontSize="9" fontWeight="bold" textAnchor="middle" fontFamily="monospace">APF INVERTER</text>

          {/* Mini FFT Bars */}
          <rect x="128" y="48" width="7" height="19" fill="#f43f5e" rx="1.5" />
          <rect x="139" y="54" width="7" height="13" fill="#f59e0b" rx="1.5" />
          <rect x="150" y="43" width="7" height="24" fill="#10b981" rx="1.5" />
          <rect x="161" y="57" width="7" height="10" fill="#a78bfa" rx="1.5" />
          <rect x="172" y="51" width="7" height="16" fill="#38bdf8" rx="1.5" />
          <rect x="183" y="59" width="7" height="8" fill="#818cf8" rx="1.5" />

          <path d="M210 47 H242" stroke="#10b981" strokeWidth="2" />

          {/* Clean IEEE 519 Grid Out */}
          <rect x="242" y="27" width="64" height="40" rx="7" fill="#064e3b" fillOpacity="0.6" stroke="#10b981" strokeWidth="1.6" />
          <text x="274" y="45" fill="#f8fafc" fontSize="8.5" fontWeight="bold" textAnchor="middle" fontFamily="monospace">CLEAN BUS</text>
          <text x="274" y="57" fill="#6ee7b7" fontSize="8" fontWeight="bold" textAnchor="middle" fontFamily="monospace">THDv &lt; 5%</text>
        </svg>
      );

    case 'dc-dc-converter':
      return (
        <svg className={svgClass} viewBox="0 0 320 95" fill="none" xmlns="http://www.w3.org/2000/svg">
          <SvgBackdrop id="dc-dc" accent="#0ea5e9" />

          {/* DC Input Vin */}
          <rect x="14" y="27" width="56" height="40" rx="7" fill="#083344" stroke="#0ea5e9" strokeWidth="1.6" />
          <text x="42" y="45" fill="#f8fafc" fontSize="9" fontWeight="bold" textAnchor="middle" fontFamily="monospace">DC Vin</text>
          <text x="42" y="57" fill="#7dd3fc" fontSize="7.5" fontWeight="bold" textAnchor="middle" fontFamily="monospace">48–400V</text>

          <path d="M70 47 H96" stroke="#38bdf8" strokeWidth="2" />

          {/* MOSFET Switch Q1 */}
          <rect x="96" y="27" width="46" height="40" rx="7" fill="#0f172a" stroke="#38bdf8" strokeWidth="1.6" />
          <path d="M110 37 V57 M118 35 V59 M126 41 V53" stroke="#7dd3fc" strokeWidth="2.2" />
          <text x="119" y="80" fill="#cbd5e1" fontSize="8" fontWeight="bold" textAnchor="middle" fontFamily="monospace">MOSFET</text>

          {/* Inductor L1 */}
          <path d="M142 47 H164" stroke="#38bdf8" strokeWidth="2" />
          <path d="M164 47 Q 170 35, 176 47 Q 182 35, 188 47 Q 194 35, 200 47" stroke="#34d399" strokeWidth="2.2" fill="none" />
          <text x="182" y="30" fill="#6ee7b7" fontSize="8.5" fontWeight="bold" textAnchor="middle" fontFamily="monospace">L1</text>

          {/* Freewheel Diode */}
          <line x1="154" y1="47" x2="154" y2="63" stroke="#38bdf8" strokeWidth="1.5" />
          <polygon points="149,63 159,63 154,73" fill="#38bdf8" />
          <line x1="149" y1="73" x2="159" y2="73" stroke="#38bdf8" strokeWidth="2" />

          <path d="M200 47 H246" stroke="#10b981" strokeWidth="2" />

          {/* Capacitor C1 */}
          <line x1="222" y1="47" x2="222" y2="59" stroke="#34d399" strokeWidth="1.5" />
          <line x1="214" y1="59" x2="230" y2="59" stroke="#10b981" strokeWidth="2.2" />
          <line x1="214" y1="64" x2="230" y2="64" stroke="#10b981" strokeWidth="2.2" />

          {/* Regulated DC Out */}
          <rect x="246" y="27" width="60" height="40" rx="7" fill="#064e3b" fillOpacity="0.6" stroke="#10b981" strokeWidth="1.6" />
          <text x="276" y="45" fill="#f8fafc" fontSize="9" fontWeight="bold" textAnchor="middle" fontFamily="monospace">Vout REG</text>
          <text x="276" y="57" fill="#6ee7b7" fontSize="8" fontWeight="bold" textAnchor="middle" fontFamily="monospace">CCM Mode</text>
        </svg>
      );

    case 'single-phase-inverter':
      return (
        <svg className={svgClass} viewBox="0 0 320 95" fill="none" xmlns="http://www.w3.org/2000/svg">
          <SvgBackdrop id="inverter" accent="#6366f1" />

          {/* 400V DC Link */}
          <rect x="14" y="27" width="56" height="40" rx="7" fill="#1e1b4b" stroke="#6366f1" strokeWidth="1.6" />
          <text x="42" y="45" fill="#f8fafc" fontSize="9" fontWeight="bold" textAnchor="middle" fontFamily="monospace">400V DC</text>
          <text x="42" y="57" fill="#a5b4fc" fontSize="7.5" fontWeight="bold" textAnchor="middle" fontFamily="monospace">Link Bus</text>

          <path d="M70 47 H96" stroke="#6366f1" strokeWidth="2" />

          {/* Full-Bridge H-Bridge (S1-S4) */}
          <rect x="96" y="22" width="80" height="50" rx="7" fill="#172554" stroke="#6366f1" strokeWidth="1.8" />
          <text x="136" y="42" fill="#f8fafc" fontSize="9" fontWeight="bold" textAnchor="middle" fontFamily="monospace">H-BRIDGE</text>
          <text x="136" y="56" fill="#a5b4fc" fontSize="8" fontWeight="bold" textAnchor="middle" fontFamily="monospace">SPWM ma: 0.85</text>

          <path d="M176 47 H202" stroke="#6366f1" strokeWidth="2" />

          {/* LC Low-pass Filter */}
          <path d="M202 47 Q 208 35, 214 47 Q 220 35, 226 47" stroke="#38bdf8" strokeWidth="2.2" fill="none" />
          <text x="214" y="30" fill="#7dd3fc" fontSize="8.5" fontWeight="bold" textAnchor="middle" fontFamily="monospace">LC</text>

          <path d="M226 47 H252" stroke="#10b981" strokeWidth="2" />

          {/* Pure 230V Sine Wave Out */}
          <rect x="252" y="24" width="54" height="42" rx="7" fill="#064e3b" fillOpacity="0.6" stroke="#10b981" strokeWidth="1.6" />
          <path d="M261 45 C 267 34, 272 34, 279 45 C 286 56, 291 56, 297 45" stroke="#34d399" strokeWidth="2.2" fill="none" />
          <text x="279" y="80" fill="#6ee7b7" fontSize="8.5" fontWeight="bold" textAnchor="middle" fontFamily="monospace">230V AC</text>
        </svg>
      );

    default:
      return (
        <svg className={svgClass} viewBox="0 0 320 95" fill="none" xmlns="http://www.w3.org/2000/svg">
          <SvgBackdrop id="default" accent="#38bdf8" />
          <path d="M20 48 H300" stroke="#38bdf8" strokeWidth="1.5" strokeDasharray="4 4" />
          <circle cx="160" cy="48" r="15" fill="#1e293b" stroke="#38bdf8" strokeWidth="1.5" />
          <text x="160" y="52" fill="#f8fafc" fontSize="11" fontWeight="bold" textAnchor="middle" fontFamily="monospace">PE</text>
        </svg>
      );
  }
};

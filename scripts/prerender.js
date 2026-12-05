import fs from 'fs';
import path from 'path';
import { fileURLToPath } from 'url';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);
const distDir = path.resolve(__dirname, '../dist');
const BASE_URL = 'https://powerelectronics.livesimulators.com';

const routes = [
  {
    path: '/',
    title: 'PowerElectronics Lab V2.4 - 7 Interactive Simulators',
    description: 'Real-time SCR firing, 6-Pulse Charger, Dual 220VDC Charger, STS <4ms Transfer, Soft Starter, Harmonics APF with FFT, and DC-DC Converter Lab.',
    h1: 'Power Electronics Lab — Interactive Electrical Engineering Simulators',
    summary: 'Free browser-based power electronics and substation protection simulator suite with real-time ODE solvers, IEC 60617 single-line diagrams, slow-motion oscilloscopes (down to 0.0001x), and IEEE/IEC fault training.',
    standards: ['IEC 60146-1-1', 'IEEE 519-2022', 'IEEE 1188', 'IEC 62040-3', 'IEC 60947-4-2'],
  },
  {
    path: '/foundation-lab',
    title: 'Foundation Lab - Power Electronics Simulator | SCR, Diode & Controlled Rectifiers',
    description: 'Explore diode, thyristor SCR, BJT/MOSFET, and controlled rectifier fundamentals with real-time waveform visualization in the Power Electronics Foundation Lab.',
    h1: 'Foundation Lab — Diode, SCR & Controlled Rectifier Simulator',
    summary: 'Interactive workbench for semiconductor switching fundamentals: diode half-wave/full-bridge rectifiers, SCR latching (IL/IH) and alpha firing angle control, MOSFET conduction loss, and RL load waveforms.',
    standards: ['IEC 60146-1-1'],
  },
  {
    path: '/single-6-pulse-charger',
    title: '6-Pulse Battery Charger Simulator | 3-Phase SCR Rectifier & Ripple Filter',
    description: 'Interactive 3-Phase 6-Pulse SCR bridge rectifier simulator with alpha-firing angle control, LC ripple filter, protection relays, and fault injection.',
    h1: 'Single 6-Pulse Battery Charger Simulator (3-Phase SCR Rectifier)',
    summary: 'Simulate a 415V AC to 110VDC/220VDC 6-pulse Graetz SCR battery charger with firing angle alpha control, LC ripple filter, reverse-feed blocking diode, IEEE 1188 battery management, and Operator/Maintenance/Reliability modes.',
    standards: ['IEC 60146-1-1', 'IEEE 1188', 'IEC 62485-2'],
  },
  {
    path: '/dual-charger-scheme',
    title: 'Dual Battery Charger Scheme Simulator | Substation 220VDC Auxiliary System',
    description: 'Industrial 220VDC dual battery charger system simulator with bus tie breaker, earth fault detection relay 64G, and station battery management.',
    h1: 'Dual Battery Charger Scheme Simulator (Substation 220VDC)',
    summary: 'Full substation 220VDC auxiliary power workbench with dual Float/Boost chargers (4x20A hot-swappable modules each), 125A bus-tie coupler, DCDB inter-bus coupler, ANSI 64/89G earth fault detection, and slow-motion 300Hz ripple waveforms.',
    standards: ['IEEE 946', 'IEEE 1188', 'IEC 62485-2'],
  },
  {
    path: '/static-switch',
    title: 'Static Transfer Switch (STS) Simulator | Sub-Cycle AC Source Transfer <4ms',
    description: 'Sub-cycle <4ms dual AC source static transfer switch simulator with phase-lock synchronization, bumpless transfer matrix, and fault ride-through.',
    h1: 'Static Transfer Switch (STS) Simulator — Sub-Cycle <4ms Transfer',
    summary: 'Dual AC source (110V/220V) static transfer switch simulator featuring Make-Before-Break (MBB) and Break-Before-Make (BBM) SCR commutation, ANSI 25 synchroscope with live V_LOAD waveform, T1+/T2- half-cycle animation, and 52-Q3 maintenance bypass interlocks.',
    standards: ['IEC 62040-3', 'IEEE 1547', 'ANSI 25'],
  },
  {
    path: '/soft-starter',
    title: 'Solid-State Soft Starter Simulator | Thyristor Motor Ramp & Torque Control',
    description: 'Thyristor voltage ramp soft starter simulator for 3-phase induction motors with current limit, thermal modeling, torque-speed curves, and water hammer mitigation.',
    h1: 'Solid-State SCR Soft Starter Simulator',
    summary: 'Three-phase induction motor soft starter workbench with SCR voltage ramp, current limit, I^2t thermal overload model, torque-speed characteristic curves, pump water-hammer trace, and bypass contactor KM1.',
    standards: ['IEC 60947-4-2', 'NEMA ICS 7'],
  },
  {
    path: '/harmonics-filter',
    title: 'Harmonics & APF Filter Simulator | IEEE 519 THD & Active Power Quality',
    description: 'Harmonic analysis simulator referenced to IEEE 519 guidelines, featuring passive tuned LC filters, Active Power Filters (APF), and real-time FFT spectrum analyzer.',
    h1: 'Harmonics & Active Power Filter (APF) Simulator',
    summary: 'Analyze non-linear VFD/rectifier load harmonics (5th, 7th, 11th, 13th) with passive tuned LC trap filters, Shunt Active Power Filter (APF) anti-harmonic current injection, real-time FFT spectrum, and IEEE 519-2022 THD compliance.',
    standards: ['IEEE 519-2022', 'IEC 61000-3-2'],
  },
  {
    path: '/dc-dc-converter',
    title: 'DC-DC Converter Simulator | Buck, Boost, Buck-Boost & SEPIC Laboratory',
    description: 'Interactive DC-DC converter simulator featuring Buck, Boost, Buck-Boost, and SEPIC topologies with CCM/DCM boundary analysis, inductor ripple, and efficiency mapping.',
    h1: 'DC-DC Converter Laboratory Simulator (Buck, Boost, Buck-Boost, SEPIC)',
    summary: 'Interactive switched-mode DC-DC power converter laboratory supporting Buck, Boost, Buck-Boost, and SEPIC topologies with CCM/DCM boundary detection, inductor current ripple, MOSFET thermal junction estimation, and synchronized PWM oscilloscope.',
    standards: ['IEC 62040', 'IEEE Power Electronics'],
  },
  {
    path: '/disclaimer',
    title: 'Educational Simulation Notice & Accuracy Disclaimer | Power Electronics Lab',
    description: 'Educational simulation notice, numerical modeling accuracy limitations, non-affiliation statement (IEEE, IEC, NFPA, OSHA), and peer-review feedback contact.',
    h1: 'Educational Simulation Notice & Accuracy Disclaimer',
    summary: 'Educational simulation notice, Golden Regression Suite numerical accuracy scope, and non-affiliation statement regarding IEEE, IEC, NFPA, and OSHA standards.',
    standards: ['Educational Use'],
  },
];

const templatePath = path.join(distDir, 'index.html');
if (!fs.existsSync(templatePath)) {
  console.error('dist/index.html not found! Please run vite build first.');
  process.exit(1);
}

const baseHtml = fs.readFileSync(templatePath, 'utf-8');

routes.forEach((route) => {
  const canonicalUrl = route.path === '/' ? `${BASE_URL}/` : `${BASE_URL}${route.path}`;
  let pageHtml = baseHtml;

  // Replace Title, Description, Canonical, Open Graph & Twitter tags per route
  pageHtml = pageHtml.replace(/<title>.*?<\/title>/s, `<title>${route.title}</title>`);
  pageHtml = pageHtml.replace(
    /<meta name="description" content=".*?" \/>/s,
    `<meta name="description" content="${route.description}" />`
  );
  pageHtml = pageHtml.replace(
    /<link rel="canonical" href=".*?" \/>/s,
    `<link rel="canonical" href="${canonicalUrl}" />`
  );
  pageHtml = pageHtml.replace(
    /<meta property="og:title" content=".*?" \/>/s,
    `<meta property="og:title" content="${route.title}" />`
  );
  pageHtml = pageHtml.replace(
    /<meta property="og:description" content=".*?" \/>/s,
    `<meta property="og:description" content="${route.description}" />`
  );
  pageHtml = pageHtml.replace(
    /<meta property="og:url" content=".*?" \/>/s,
    `<meta property="og:url" content="${canonicalUrl}" />`
  );
  pageHtml = pageHtml.replace(
    /<meta name="twitter:title" content=".*?" \/>/s,
    `<meta name="twitter:title" content="${route.title}" />`
  );
  pageHtml = pageHtml.replace(
    /<meta name="twitter:description" content=".*?" \/>/s,
    `<meta name="twitter:description" content="${route.description}" />`
  );

  // Inject semantic fallback HTML inside <div id="root"> for non-JS LLM/search crawlers (replaced on React mount)
  const navLinks = routes
    .map((r) => `<li><a href="${r.path === '/' ? '/' : r.path}">${r.h1}</a></li>`)
    .join('');
  const semanticHtml = `<main data-prerendered="true" style="max-width:960px;margin:2rem auto;padding:1rem;font-family:system-ui,sans-serif;color:#e2e8f0;background:#0a0f1e"><h1>${route.h1}</h1><p>${route.summary}</p><p><strong>Referenced Standards:</strong> ${route.standards.join(', ')}</p><nav aria-label="Power Electronics Lab Simulators"><h2>Available Simulators</h2><ul>${navLinks}</ul></nav></main>`;
  pageHtml = pageHtml.replace('<div id="root"></div>', `<div id="root">${semanticHtml}</div>`);

  if (route.path === '/') {
    fs.writeFileSync(templatePath, pageHtml, 'utf-8');
    console.log('✓ Prerendered dist/index.html');
  } else {
    const routeDir = path.join(distDir, route.path.replace('/', ''));
    if (!fs.existsSync(routeDir)) {
      fs.mkdirSync(routeDir, { recursive: true });
    }
    fs.writeFileSync(path.join(routeDir, 'index.html'), pageHtml, 'utf-8');
    console.log(`✓ Prerendered dist${route.path}/index.html`);
  }
});

console.log('Static prerendering completed successfully!');

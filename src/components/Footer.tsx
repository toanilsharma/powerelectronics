import React, { useState } from 'react';
import { Mail, ExternalLink, Activity, ArrowUpRight, Share2, Copy, Check, ShieldCheck, Cookie, AlertTriangle, Scale, FlaskConical, Cpu, Repeat, Zap, BatteryCharging, ArrowLeftRight, Gauge, BarChart3, Compass, Settings2 } from 'lucide-react';

interface FooterProps {
  isDarkMode?: boolean;
  setActiveTab?: (tab: string | null) => void;
  onOpenContact?: () => void;
  onOpenPrivacy?: () => void;
  onOpenTerms?: () => void;
  onOpenAbout?: () => void;
  onOpenDisclaimer?: () => void;
  setShowHelp?: (show: boolean) => void;
  setShowStandards?: (show: boolean) => void;
}

export const Footer: React.FC<FooterProps> = ({
  isDarkMode = true,
  setActiveTab,
  onOpenContact,
  onOpenPrivacy,
  onOpenTerms,
  onOpenAbout,
  onOpenDisclaimer,
  setShowHelp,
  setShowStandards,
}) => {
  const [linkCopied, setLinkCopied] = useState(false);
  const currentYear = new Date().getFullYear();

  const handleCopyLink = () => {
    if (navigator?.clipboard?.writeText) {
      navigator.clipboard.writeText('https://livesimulators.com');
      setLinkCopied(true);
      setTimeout(() => setLinkCopied(false), 2500);
    }
  };

  const shareUrl = encodeURIComponent('https://livesimulators.com');
  const shareTitle = encodeURIComponent('LiveSimulators — Free Interactive First-Principles Engineering & Physics Simulators');

  const socialLinks = [
    {
      name: 'LinkedIn',
      url: `https://www.linkedin.com/sharing/share-offsite/?url=${shareUrl}`,
      colorClass: 'bg-[#0077b5]/15 hover:bg-[#0077b5] text-[#70b5f9] hover:text-white border-[#0077b5]/40 hover:border-[#0077b5]',
      icon: (
        <svg className="w-3.5 h-3.5 fill-current" viewBox="0 0 24 24">
          <path d="M19 0h-14c-2.761 0-5 2.239-5 5v14c0 2.761 2.239 5 5 5h14c2.762 0 5-2.239 5-5v-14c0-2.761-2.238-5-5-5zm-11 19h-3v-11h3v11zm-1.5-12.268c-.966 0-1.75-.79-1.75-1.764s.784-1.764 1.75-1.764 1.75.79 1.75 1.764-.783 1.764-1.75 1.764zm13.5 12.268h-3v-5.604c0-3.368-4-3.113-4 0v5.604h-3v-11h3v1.765c1.396-2.586 7-2.777 7 2.476v6.759z" />
        </svg>
      ),
    },
    {
      name: 'X (Twitter)',
      url: `https://twitter.com/intent/tweet?url=${shareUrl}&text=${shareTitle}`,
      colorClass: 'bg-white/10 hover:bg-white text-slate-200 hover:text-black border-slate-700 hover:border-white',
      icon: (
        <svg className="w-3.5 h-3.5 fill-current" viewBox="0 0 24 24">
          <path d="M18.244 2.25h3.308l-7.227 8.26 8.502 11.24H16.17l-5.214-6.817L4.99 21.75H1.68l7.73-8.835L1.254 2.25H8.08l4.713 6.231zm-1.161 17.52h1.833L7.084 4.126H5.117z" />
        </svg>
      ),
    },
    {
      name: 'WhatsApp',
      url: `https://api.whatsapp.com/send?text=${shareTitle}%20${shareUrl}`,
      colorClass: 'bg-[#25D366]/15 hover:bg-[#25D366] text-[#25D366] hover:text-white border-[#25D366]/40 hover:border-[#25D366]',
      icon: (
        <svg className="w-3.5 h-3.5 fill-current" viewBox="0 0 24 24">
          <path d="M.057 24l1.687-6.163c-1.041-1.804-1.588-3.849-1.587-5.946.003-6.556 5.338-11.891 11.893-11.891 3.181.001 6.167 1.24 8.413 3.488 2.245 2.248 3.481 5.236 3.48 8.414-.003 6.557-5.338 11.892-11.893 11.892-1.99-.001-3.951-.5-5.688-1.448l-6.305 1.654zm6.597-3.807c1.676.995 3.276 1.591 5.392 1.592 5.448 0 9.886-4.434 9.889-9.885.002-5.462-4.415-9.89-9.881-9.892-5.452 0-9.887 4.434-9.889 9.884-.001 2.225.651 3.891 1.746 5.634l-.999 3.648 3.742-.981zm11.387-5.464c-.074-.124-.272-.198-.57-.347-.297-.149-1.758-.868-2.031-.967-.272-.099-.47-.149-.669.149-.198.297-.768.967-.941 1.165-.173.198-.347.223-.644.074-.297-.149-1.255-.462-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.297-.347.446-.521.151-.172.2-.296.3-.495.099-.198.05-.372-.025-.521-.075-.148-.669-1.611-.916-2.206-.242-.579-.487-.501-.669-.51l-.57-.01c-.198 0-.52.074-.792.372s-1.04 1.016-1.04 2.479 1.065 2.876 1.213 3.074c.149.198 2.095 3.2 5.076 4.487.709.306 1.263.489 1.694.626.712.226 1.36.194 1.872.118.571-.085 1.758-.719 2.006-1.413.248-.695.248-1.29.173-1.414z" />
        </svg>
      ),
    },
    {
      name: 'Reddit',
      url: `https://reddit.com/submit?url=${shareUrl}&title=${shareTitle}`,
      colorClass: 'bg-[#FF4500]/15 hover:bg-[#FF4500] text-[#FF4500] hover:text-white border-[#FF4500]/40 hover:border-[#FF4500]',
      icon: (
        <svg className="w-3.5 h-3.5 fill-current" viewBox="0 0 24 24">
          <path d="M12 0c-6.627 0-12 5.373-12 12s5.373 12 12 12 12-5.373 12-12-5.373-12-12-12zm7.625 13.875c.012.164.018.33.018.498 0 2.535-2.94 4.59-6.564 4.59s-6.564-2.055-6.564-4.59c0-.168.006-.334.018-.498-.59-.344-.988-.979-.988-1.706 0-1.096.889-1.984 1.984-1.984.542 0 1.033.218 1.393.57 1.15-.79 2.709-1.303 4.444-1.364l.872-4.098 2.848.605c.083-.497.513-.878 1.03-.878.58 0 1.05.47 1.05 1.05s-.47 1.05-1.05 1.05c-.538 0-.98-.406-1.038-.927l-2.457-.523-.746 3.513c1.78.051 3.385.57 4.562 1.378.364-.361.865-.586 1.419-.586 1.095 0 1.984.888 1.984 1.984 0 .727-.398 1.362-.988 1.706zm-8.875-1.875c-.69 0-1.25.56-1.25 1.25s.56 1.25 1.25 1.25 1.25-.56 1.25-1.25-.56-1.25-1.25-1.25zm5.5 0c-.69 0-1.25.56-1.25 1.25s.56 1.25 1.25 1.25 1.25-.56 1.25-1.25-.56-1.25-1.25-1.25zm-6.275 4.965c-.09-.091-.09-.237 0-.327.279-.279 1.163-.638 2.025-.638s1.746.359 2.025.638c.09.09.09.236 0 .327-.09.09-.236.09-.327 0-.21-.21-.92-.465-1.698-.465s-1.488.255-1.698.465c-.091.09-.237.09-.327 0z" />
        </svg>
      ),
    },
    {
      name: 'Telegram',
      url: `https://t.me/share/url?url=${shareUrl}&text=${shareTitle}`,
      colorClass: 'bg-[#229ED9]/15 hover:bg-[#229ED9] text-[#229ED9] hover:text-white border-[#229ED9]/40 hover:border-[#229ED9]',
      icon: (
        <svg className="w-3.5 h-3.5 fill-current" viewBox="0 0 24 24">
          <path d="M12 0c-6.627 0-12 5.373-12 12s5.373 12 12 12 12-5.373 12-12-5.373-12-12-12zm5.894 8.221l-1.97 9.28c-.145.658-.537.818-1.084.508l-3-2.21-1.446 1.394c-.16.16-.295.295-.605.295l.213-3.053 5.56-5.023c.242-.213-.054-.333-.373-.121l-6.871 4.326-2.962-.924c-.643-.204-.657-.643.136-.953l11.57-4.461c.536-.195 1.006.128.832.942z" />
        </svg>
      ),
    },
    {
      name: 'Facebook',
      url: `https://www.facebook.com/sharer/sharer.php?u=${shareUrl}`,
      colorClass: 'bg-[#1877F2]/15 hover:bg-[#1877F2] text-[#1877F2] hover:text-white border-[#1877F2]/40 hover:border-[#1877F2]',
      icon: (
        <svg className="w-3.5 h-3.5 fill-current" viewBox="0 0 24 24">
          <path d="M9 8h-3v4h3v12h5v-12h3.642l.358-4h-4v-1.667c0-.955.192-1.333 1.115-1.333h2.885v-5h-3.808c-3.596 0-5.192 1.583-5.192 4.615v3.385z" />
        </svg>
      ),
    },
  ];

  const industrialLabs = [
    {
      id: 'power-electronics-lab',
      name: 'Power Electronics Lab',
      modules: 16,
      dept: 'electrical',
      url: 'https://powerelectronics.livesimulators.com',
      isCurrent: true,
    },
    {
      id: 'safeops-ups',
      name: 'SafeOps UPS',
      modules: 12,
      dept: 'instrumentation',
      url: 'https://upslab.livesimulators.com',
      isCurrent: false,
    },
    {
      id: 'power-systems-lab',
      name: 'Power Systems Lab',
      modules: 14,
      dept: 'electrical',
      url: 'https://powersystemlab.netlify.app',
      isCurrent: false,
    },
    {
      id: 'electrolive-electrical-safety',
      name: 'ElectroLive Electrical Safety',
      modules: 10,
      dept: 'electrical',
      url: 'https://electrolive.netlify.app',
      isCurrent: false,
    },
  ];

  const disciplines = [
    { name: 'Electrical Engineering', url: 'https://livesimulators.com/department/electrical' },
    { name: 'Mechanical Systems', url: 'https://livesimulators.com/department/mechanical' },
    { name: 'Control & Signals', url: 'https://livesimulators.com/department/control' },
    { name: 'Chemical & Process', url: 'https://livesimulators.com/department/chemical' },
    { name: 'Civil & Structural', url: 'https://livesimulators.com/department/civil' },
    { name: 'Applied Physics', url: 'https://livesimulators.com/department/physics' },
  ];

  const peSimulators = [
    { id: 'foundation-lab', label: 'Foundation Lab', icon: <FlaskConical className="w-3.5 h-3.5 text-emerald-500" /> },
    { id: 'dc-dc-converter', label: 'DC-DC Converter', icon: <Cpu className="w-3.5 h-3.5 text-sky-500" /> },
    { id: 'single-phase-inverter', label: 'SPWM Inverter', icon: <Repeat className="w-3.5 h-3.5 text-indigo-500" /> },
    { id: 'single-charger', label: '6-Pulse Charger', icon: <Zap className="w-3.5 h-3.5 text-amber-500" /> },
    { id: 'dual-charger', label: 'Dual Substation', icon: <BatteryCharging className="w-3.5 h-3.5 text-yellow-500" /> },
    { id: 'static-switch', label: 'Static Switch', icon: <ArrowLeftRight className="w-3.5 h-3.5 text-rose-500" /> },
    { id: 'soft-starter', label: 'Soft Starter', icon: <Gauge className="w-3.5 h-3.5 text-teal-500" /> },
    { id: 'harmonics', label: 'Harmonics & PQ', icon: <BarChart3 className="w-3.5 h-3.5 text-purple-500" /> },
  ];

  const handleJumpSim = (id: string) => {
    if (setActiveTab) {
      setActiveTab(id);
      window.scrollTo({ top: 0, behavior: 'smooth' });
    }
  };

  const companionTools = [
    { name: 'DesignCalculators.co.in', tag: 'IEEE / IEC / ASME', url: 'https://designcalculators.co.in', icon: <Compass className="w-3.5 h-3.5 text-emerald-500" /> },
    { name: 'ReliabilityTools.co.in', tag: 'Weibull / SIL / MTBF', url: 'https://reliabilitytools.co.in', icon: <Settings2 className="w-3.5 h-3.5 text-violet-500" /> },
  ];

  return (
    <footer className={`w-full border-t font-sans text-xs relative overflow-hidden select-none transition-colors duration-300 ${
      isDarkMode
        ? 'bg-[#03060d] border-slate-800/90 text-slate-400'
        : 'bg-slate-50/90 border-slate-200 text-slate-600'
    }`}>
      {/* Subtle Top Accent Line */}
      <div className="h-[2px] w-full bg-gradient-to-r from-blue-600 via-sky-400 to-emerald-400 absolute top-0 left-0 right-0" />

      <div className="max-w-[1680px] mx-auto px-4 sm:px-6 lg:px-10 2xl:px-12 py-10 lg:py-12 relative z-10">
        {/* 1. Clean 4-Column Executive Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-12 gap-8 lg:gap-10">
          {/* Column 1: Brand & Founder (3 cols) */}
          <div className="lg:col-span-3 space-y-3.5">
            <a
              href="https://livesimulators.com"
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2.5 group"
            >
              <div className={`w-8 h-8 rounded-lg border flex items-center justify-center group-hover:scale-105 transition-transform ${
                isDarkMode
                  ? 'bg-cyan-500/15 border-cyan-500/40 text-cyan-400'
                  : 'bg-blue-50 border-blue-200 text-blue-600'
              }`}>
                <Activity className="w-4 h-4" />
              </div>
              <span className={`font-display text-lg font-extrabold tracking-tight ${isDarkMode ? 'text-white' : 'text-slate-900'}`}>
                LiveSimulators<span className={isDarkMode ? 'text-cyan-400' : 'text-blue-600'}>.com</span>
              </span>
            </a>

            <p className={`text-xs font-medium leading-relaxed max-w-xs m-0 ${isDarkMode ? 'text-slate-400' : 'text-slate-600'}`}>
              First-principles browser simulations turning differential engineering equations into interactive physical intuition.
            </p>

            {/* Compact Founder Contact Row */}
            <div className={`pt-2 flex flex-wrap items-center gap-x-3 gap-y-1.5 text-[11px] font-mono ${isDarkMode ? 'text-slate-400' : 'text-slate-500'}`}>
              <span className={`font-bold ${isDarkMode ? 'text-slate-200' : 'text-slate-800'}`}>Anil Sharma</span>
              <span>·</span>
              <a href="mailto:0808miracle@gmail.com" className="hover:text-blue-600 dark:hover:text-cyan-400 transition-colors flex items-center gap-1">
                <Mail className="w-3 h-3" />
                <span>Email</span>
              </a>
              <span>·</span>
              <a
                href="https://www.linkedin.com/in/toanilsharma/"
                target="_blank"
                rel="noopener noreferrer"
                className="hover:text-blue-600 dark:hover:text-cyan-400 transition-colors flex items-center gap-1"
              >
                <span>LinkedIn</span>
                <ExternalLink className="w-2.5 h-2.5 opacity-60" />
              </a>
            </div>
          </div>

          {/* Column 2: All 8 Power Electronics Simulators (4 cols) */}
          <div className="lg:col-span-4 space-y-3">
            <h4 className={`font-display font-bold text-[11px] uppercase tracking-wider m-0 ${isDarkMode ? 'text-white' : 'text-slate-900'}`}>
              Power Electronics Labs ({peSimulators.length})
            </h4>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-x-4 gap-y-2">
              {peSimulators.map((sim) => (
                <button
                  key={sim.id}
                  type="button"
                  onClick={() => handleJumpSim(sim.id)}
                  className={`flex items-center gap-2 text-left text-xs font-medium bg-transparent border-none p-0 cursor-pointer transition-colors group ${
                    isDarkMode ? 'text-slate-300 hover:text-cyan-400' : 'text-slate-600 hover:text-blue-600'
                  }`}
                >
                  <span className="shrink-0 opacity-85 group-hover:opacity-100">{sim.icon}</span>
                  <span className="truncate">{sim.label}</span>
                </button>
              ))}
            </div>
          </div>

          {/* Column 3: LiveSimulators Ecosystem & Companion Tools (3 cols) */}
          <div className="lg:col-span-3 space-y-3">
            <h4 className={`font-display font-bold text-[11px] uppercase tracking-wider m-0 ${isDarkMode ? 'text-white' : 'text-slate-900'}`}>
              Ecosystem &amp; Companion Portals
            </h4>
            <ul className="space-y-2 m-0 p-0 list-none">
              {industrialLabs.filter(l => !l.isCurrent).map((lab) => (
                <li key={lab.id}>
                  <a
                    href={lab.url}
                    target="_blank"
                    rel="noopener noreferrer"
                    className={`flex items-center justify-between gap-2 text-xs font-medium transition-colors group ${
                      isDarkMode ? 'text-slate-300 hover:text-cyan-400' : 'text-slate-600 hover:text-blue-600'
                    }`}
                  >
                    <span className="flex items-center gap-1.5 truncate">
                      <Zap className="w-3 h-3 text-blue-500 shrink-0" />
                      <span className="truncate">{lab.name}</span>
                    </span>
                    <ExternalLink className="w-3 h-3 opacity-40 group-hover:opacity-100 shrink-0" />
                  </a>
                </li>
              ))}
              {companionTools.map((tool) => (
                <li key={tool.name}>
                  <a
                    href={tool.url}
                    target="_blank"
                    rel="noopener noreferrer"
                    className={`flex items-center justify-between gap-2 text-xs font-medium transition-colors group ${
                      isDarkMode ? 'text-slate-300 hover:text-cyan-400' : 'text-slate-600 hover:text-blue-600'
                    }`}
                  >
                    <span className="flex items-center gap-1.5 truncate">
                      {tool.icon}
                      <span className="truncate">{tool.name}</span>
                    </span>
                    <span className={`text-[9.5px] font-mono px-1.5 py-0.5 rounded border shrink-0 ${
                      isDarkMode ? 'bg-slate-900 border-slate-800 text-slate-400' : 'bg-white border-slate-200 text-slate-500'
                    }`}>
                      {tool.tag}
                    </span>
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* Column 4: Resources & Legal (2 cols) */}
          <div className="lg:col-span-2 space-y-3">
            <h4 className={`font-display font-bold text-[11px] uppercase tracking-wider m-0 ${isDarkMode ? 'text-white' : 'text-slate-900'}`}>
              Resources &amp; Legal
            </h4>
            <ul className="space-y-2 m-0 p-0 list-none text-xs">
              <li>
                <button type="button" onClick={onOpenAbout} className={`bg-transparent border-none p-0 cursor-pointer text-xs font-medium transition-colors ${isDarkMode ? 'text-slate-300 hover:text-cyan-400' : 'text-slate-600 hover:text-blue-600'}`}>
                  About Us
                </button>
              </li>
              <li>
                <button type="button" onClick={onOpenContact} className={`bg-transparent border-none p-0 cursor-pointer text-xs font-medium transition-colors ${isDarkMode ? 'text-slate-300 hover:text-cyan-400' : 'text-slate-600 hover:text-blue-600'}`}>
                  Contact Us
                </button>
              </li>
              {setShowStandards && (
                <li>
                  <button type="button" onClick={() => setShowStandards(true)} className={`bg-transparent border-none p-0 cursor-pointer text-xs font-medium transition-colors ${isDarkMode ? 'text-slate-300 hover:text-cyan-400' : 'text-slate-600 hover:text-blue-600'}`}>
                    Standards Matrix
                  </button>
                </li>
              )}
              <li>
                <button type="button" onClick={onOpenDisclaimer} className={`bg-transparent border-none p-0 cursor-pointer text-xs font-medium transition-colors ${isDarkMode ? 'text-slate-300 hover:text-cyan-400' : 'text-slate-600 hover:text-blue-600'}`}>
                  Disclaimer
                </button>
              </li>
              <li>
                <button type="button" onClick={onOpenPrivacy} className={`bg-transparent border-none p-0 cursor-pointer text-xs font-medium transition-colors ${isDarkMode ? 'text-slate-300 hover:text-cyan-400' : 'text-slate-600 hover:text-blue-600'}`}>
                  Privacy &amp; Terms
                </button>
              </li>
            </ul>
          </div>
        </div>

        {/* 2. Compact Notice & Share Strip */}
        <div className={`mt-8 pt-6 border-t flex flex-col lg:flex-row lg:items-center justify-between gap-4 ${
          isDarkMode ? 'border-slate-800/80' : 'border-slate-200'
        }`}>
          <p className={`text-[11px] leading-relaxed max-w-3xl m-0 ${isDarkMode ? 'text-slate-500' : 'text-slate-500'}`}>
            <strong className={isDarkMode ? 'text-slate-400' : 'text-slate-700'}>Educational Notice:</strong>{' '}
            Model-based ODE simulations for learning and academic reference only. Standards (IEEE, IEC, NFPA, OSHA) are cited strictly for educational alignment without affiliation or endorsement.{' '}
            <button type="button" onClick={onOpenDisclaimer} className="underline hover:text-blue-600 dark:hover:text-cyan-400 bg-transparent border-none p-0 cursor-pointer text-[11px] font-medium">
              Full Disclaimer
            </button>
          </p>

          <div className="flex items-center gap-2 shrink-0">
            <span className={`text-[11px] font-medium mr-1 ${isDarkMode ? 'text-slate-500' : 'text-slate-400'}`}>Share:</span>
            {socialLinks.slice(0, 3).map((s) => (
              <a
                key={s.name}
                href={s.url}
                target="_blank"
                rel="noopener noreferrer"
                title={`Share on ${s.name}`}
                aria-label={`Share on ${s.name}`}
                className={`w-8 h-8 rounded-lg border flex items-center justify-center transition-all ${
                  isDarkMode
                    ? 'bg-slate-900 border-slate-800 text-slate-400 hover:text-white hover:border-slate-600'
                    : 'bg-white border-slate-200 text-slate-600 hover:text-blue-600 hover:border-blue-300'
                }`}
              >
                {s.icon}
              </a>
            ))}
            <button
              onClick={handleCopyLink}
              type="button"
              title="Copy LiveSimulators.com Link"
              className={`h-8 px-2.5 rounded-lg border text-[11px] font-medium flex items-center gap-1.5 cursor-pointer transition-all ${
                linkCopied
                  ? 'bg-emerald-500/15 text-emerald-600 dark:text-emerald-300 border-emerald-500/40'
                  : isDarkMode
                    ? 'bg-slate-900 border-slate-800 text-slate-300 hover:border-slate-600'
                    : 'bg-white border-slate-200 text-slate-600 hover:border-slate-300'
              }`}
            >
              {linkCopied ? <Check className="w-3.5 h-3.5 text-emerald-500" /> : <Copy className="w-3.5 h-3.5 opacity-70" />}
              <span>{linkCopied ? 'Copied' : 'Copy Link'}</span>
            </button>
          </div>
        </div>

        {/* 3. Clean Copyright Bar */}
        <div className={`mt-5 pt-4 border-t flex flex-col sm:flex-row items-center justify-between gap-2 text-[11px] font-mono ${
          isDarkMode ? 'border-slate-900 text-slate-500' : 'border-slate-200/80 text-slate-500'
        }`}>
          <div>
            © {currentYear} LiveSimulators.com · All engineering principles conserved.
          </div>
          <div className="flex items-center gap-3">
            <a href="https://livesimulators.com/cookie-policy" target="_blank" rel="noopener noreferrer" className="hover:text-blue-600 dark:hover:text-cyan-400 transition-colors">
              Cookie Policy
            </a>
            <span>·</span>
            <button type="button" onClick={onOpenTerms} className="bg-transparent border-none p-0 cursor-pointer text-[11px] font-mono hover:text-blue-600 dark:hover:text-cyan-400 transition-colors">
              Terms
            </button>
            <span>·</span>
            <span className="flex items-center gap-1.5">
              <span className="w-1.5 h-1.5 rounded-full bg-emerald-500" />
              <span>Open Academic Access</span>
            </span>
          </div>
        </div>
      </div>
    </footer>
  );
};

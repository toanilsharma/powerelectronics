import React from 'react';
import { Activity, ExternalLink, FlaskConical, Zap, BatteryCharging, ArrowLeftRight, Gauge, BarChart3, Cpu, Repeat } from 'lucide-react';

/**
 * CommonFooter.jsx - Shared Global Footer Component for all PE Lab simulator pages.
 * Fully aligned with the LiveSimulators.com network aesthetic, companion portals, and legal notices.
 */
export const CommonFooter = ({ isDarkMode = false }) => {
  return (
    <footer className={`w-full border-t font-sans relative z-30 shrink-0 py-8 px-4 sm:px-6 lg:px-12 2xl:px-16 select-none transition-colors duration-300 ${
      isDarkMode
        ? 'border-slate-800/90 bg-[#03060d] text-slate-400'
        : 'border-slate-200 bg-slate-50 text-slate-600'
    }`}>
      {/* Top Accent Gradient Line */}
      <div className="h-[2px] w-full bg-gradient-to-r from-blue-600 via-sky-400 to-emerald-400 absolute top-0 left-0 right-0" />

      {/* Ambient background glow */}
      {isDarkMode && (
        <div className="absolute -bottom-24 left-1/2 -translate-x-1/2 w-[500px] h-[150px] bg-cyan-950/15 rounded-full blur-[90px] pointer-events-none" />
      )}

      <div className="w-full max-w-[1720px] mx-auto flex flex-col items-center justify-center gap-4 text-center relative z-10">
        {/* Row 1: LiveSimulators Brand & Tagline */}
        <div className="flex flex-col sm:flex-row items-center justify-center gap-2 sm:gap-4">
          <a
            href="https://livesimulators.com"
            target="_blank"
            rel="noopener noreferrer"
            className="flex items-center gap-2 group"
          >
            <div className={`w-6 h-6 rounded-lg border flex items-center justify-center group-hover:scale-105 transition-transform ${
              isDarkMode
                ? 'bg-cyan-500/15 border-cyan-500/40 text-cyan-400'
                : 'bg-blue-50 border-blue-200 text-blue-600'
            }`}>
              <Activity className="w-3.5 h-3.5" />
            </div>
            <span className={`font-extrabold text-sm tracking-tight font-display ${isDarkMode ? 'text-white' : 'text-slate-900'}`}>
              LiveSimulators<span className={isDarkMode ? 'text-cyan-400' : 'text-blue-600'}>.com</span>
            </span>
          </a>
          <span className={`hidden sm:inline ${isDarkMode ? 'text-slate-700' : 'text-slate-300'}`}>|</span>
          <p className={`text-xs font-display font-medium m-0 ${isDarkMode ? 'text-slate-300' : 'text-slate-700'}`}>
            &ldquo;Don&apos;t Just Read Engineering. See It Happen.&rdquo;
          </p>
        </div>

        {/* Row 2: Interactive Simulator Quick Links (Pills) */}
        <div className="flex flex-wrap items-center justify-center gap-1.5 text-[11px] font-mono py-0.5">
          {[
            { label: 'Foundation Lab', icon: <FlaskConical className="w-3 h-3 text-emerald-500" />, href: '/foundation-lab', cls: isDarkMode ? 'hover:text-cyan-300' : 'hover:text-blue-700' },
            { label: '6-Pulse Charger', icon: <Zap className="w-3 h-3 text-amber-500" />, href: '/single-6-pulse-charger', cls: isDarkMode ? 'hover:text-amber-300' : 'hover:text-amber-700' },
            { label: 'Dual Substation', icon: <BatteryCharging className="w-3 h-3 text-yellow-500" />, href: '/dual-charger-scheme', cls: isDarkMode ? 'hover:text-yellow-300' : 'hover:text-amber-700' },
            { label: 'Static Switch', icon: <ArrowLeftRight className="w-3 h-3 text-rose-500" />, href: '/static-switch', cls: isDarkMode ? 'hover:text-rose-300' : 'hover:text-rose-700' },
            { label: 'Soft Starter', icon: <Gauge className="w-3 h-3 text-teal-500" />, href: '/soft-starter', cls: isDarkMode ? 'hover:text-teal-300' : 'hover:text-teal-700' },
            { label: 'Harmonics PQ', icon: <BarChart3 className="w-3 h-3 text-purple-500" />, href: '/harmonics-filter', cls: isDarkMode ? 'hover:text-purple-300' : 'hover:text-purple-700' },
            { label: 'DC-DC Converter', icon: <Cpu className="w-3 h-3 text-sky-500" />, href: '/dc-dc-converter', cls: isDarkMode ? 'hover:text-emerald-300' : 'hover:text-emerald-700' },
            { label: 'SPWM Inverter', icon: <Repeat className="w-3 h-3 text-indigo-500" />, href: '/single-phase-inverter', cls: isDarkMode ? 'hover:text-amber-300' : 'hover:text-indigo-700' },
          ].map((item) => (
            <a
              key={item.href}
              href={item.href}
              className={`px-2.5 py-1 rounded-lg border transition-all flex items-center gap-1.5 ${
                isDarkMode
                  ? 'bg-slate-900/60 border-slate-800 text-slate-300 hover:border-cyan-500/50'
                  : 'bg-white border-slate-200 text-slate-700 hover:border-blue-400 shadow-xs'
              } ${item.cls}`}
            >
              {item.icon}
              <span>{item.label}</span>
            </a>
          ))}
        </div>

        {/* Row 3: Companion Portals Bar */}
        <div className={`flex flex-wrap items-center justify-center gap-4 sm:gap-8 text-[11px] font-mono border-t border-b py-2.5 w-full max-w-4xl ${
          isDarkMode ? 'text-slate-400 border-slate-800/80' : 'text-slate-600 border-slate-200'
        }`}>
          <div className="flex items-center gap-1.5">
            <span className={`w-1.5 h-1.5 rounded-full ${isDarkMode ? 'bg-cyan-400' : 'bg-blue-600'}`} />
            <span className={`font-bold ${isDarkMode ? 'text-white' : 'text-slate-900'}`}>Companion Portals:</span>
          </div>

          <a
            href="https://designcalculators.co.in"
            target="_blank"
            rel="noopener noreferrer"
            className={`hover:underline flex items-center gap-1 font-semibold ${isDarkMode ? 'text-emerald-400' : 'text-emerald-700'}`}
          >
            <span>DesignCalculators.co.in (IEEE/IEC/ASME)</span>
            <ExternalLink className="w-2.5 h-2.5 opacity-70" />
          </a>

          <a
            href="https://reliabilitytools.co.in"
            target="_blank"
            rel="noopener noreferrer"
            className={`hover:underline flex items-center gap-1 font-semibold ${isDarkMode ? 'text-violet-400' : 'text-violet-700'}`}
          >
            <span>ReliabilityTools.co.in (Weibull/SIL/MTBF)</span>
            <ExternalLink className="w-2.5 h-2.5 opacity-70" />
          </a>

          <a
            href="https://upslab.livesimulators.com"
            target="_blank"
            rel="noopener noreferrer"
            className={`hover:underline flex items-center gap-1 font-semibold ${isDarkMode ? 'text-cyan-400' : 'text-blue-700'}`}
          >
            <span>SafeOps UPS Lab</span>
            <ExternalLink className="w-2.5 h-2.5 opacity-70" />
          </a>
        </div>

        {/* Row 4: Authoritative Educational Notice */}
        <div className={`rounded-xl border p-3 text-[10.5px] font-mono leading-relaxed w-full max-w-5xl text-left sm:text-center ${
          isDarkMode ? 'border-slate-800/90 bg-[#040812]/95 text-slate-500' : 'border-slate-200 bg-white text-slate-500'
        }`}>
          <p className="m-0">
            <strong className={isDarkMode ? 'text-slate-400' : 'text-slate-700'}>Non-Affiliation &amp; Standards Reference Notice:</strong> All product names, trademarks, and standard designations (IEEE, IEC, ASME, API, ISO, ISA, NFPA, OSHA) belong to their respective proprietary owners. Mention of any standard or code is strictly for academic curriculum alignment, educational identification, and computational modeling context only.
          </p>
        </div>

        {/* Row 5: Copyright & Status Bar */}
        <div className="flex flex-col sm:flex-row items-center justify-between gap-2 text-[10px] text-slate-500 w-full max-w-5xl font-mono pt-1">
          <div className="flex items-center gap-2">
            <span className="w-1.5 h-1.5 rounded-full bg-emerald-400" />
            <span>FLOAT64 ENGINE</span>
            <span>•</span>
            <span>GOOGLE TAG: G-WX8V8HH57V</span>
          </div>

          <div className="flex items-center gap-3 text-slate-400">
            <a href="/disclaimer" className="text-amber-400 hover:underline font-bold">
              Disclaimer
            </a>
            <span>·</span>
            <a href="https://livesimulators.com/cookie-policy" target="_blank" rel="noopener noreferrer" className="hover:text-cyan-300">
              Cookie Policy
            </a>
            <span>·</span>
            <a href="/privacy" className="hover:text-cyan-300">
              Privacy
            </a>
            <span>·</span>
            <a href="/terms" className="hover:text-cyan-300">
              Terms
            </a>
          </div>

          <div>
            © {new Date().getFullYear()} LiveSimulators.com. All engineering principles conserved.
          </div>
        </div>
      </div>
    </footer>
  );
};

import React from 'react';
import {
  ArrowLeft,
  Play,
  Pause,
  HelpCircle,
  FlaskConical,
  Cpu,
  Repeat,
  Zap,
  BatteryCharging,
  ArrowLeftRight,
  Gauge,
  BarChart3,
} from 'lucide-react';

interface SimulatorTopBarProps {
  simId: string;
  title: string;
  voltage?: string;
  standards?: string[];
  isDarkMode: boolean;
  isRunning?: boolean;
  onToggleRunning?: () => void;
  onBack: () => void;
  onOpenHelp?: () => void;
  showEngineControls?: boolean;
}

const getSimIcon = (simId: string) => {
  switch (simId) {
    case 'foundation-lab':
      return <FlaskConical className="w-4 h-4 text-emerald-500" />;
    case 'dc-dc-converter':
      return <Cpu className="w-4 h-4 text-sky-500" />;
    case 'single-phase-inverter':
      return <Repeat className="w-4 h-4 text-indigo-500" />;
    case 'single-charger':
      return <Zap className="w-4 h-4 text-amber-500" />;
    case 'dual-charger':
      return <BatteryCharging className="w-4 h-4 text-yellow-500" />;
    case 'static-switch':
      return <ArrowLeftRight className="w-4 h-4 text-rose-500" />;
    case 'soft-starter':
      return <Gauge className="w-4 h-4 text-teal-500" />;
    case 'harmonics':
      return <BarChart3 className="w-4 h-4 text-purple-500" />;
    default:
      return <Zap className="w-4 h-4 text-blue-500" />;
  }
};

export const SimulatorTopBar: React.FC<SimulatorTopBarProps> = ({
  simId,
  title,
  voltage,
  standards = [],
  isDarkMode,
  isRunning = true,
  onToggleRunning,
  onBack,
  onOpenHelp,
  showEngineControls = true,
}) => {
  return (
    <div
      className={`w-full border-b px-4 sm:px-6 py-2.5 flex flex-wrap items-center justify-between gap-3 shrink-0 transition-colors ${
        isDarkMode
          ? 'bg-[#0b1220] border-slate-800/90 text-slate-100'
          : 'bg-slate-50/95 border-slate-200 text-slate-900'
      }`}
    >
      {/* Left: Back + Icon + Title + Specs */}
      <div className="flex items-center gap-3 min-w-0">
        <button
          type="button"
          onClick={onBack}
          className={`h-8 px-2.5 rounded-lg border text-xs font-semibold flex items-center gap-1.5 cursor-pointer transition-all shrink-0 ${
            isDarkMode
              ? 'bg-slate-900 hover:bg-slate-800 border-slate-700/80 text-slate-300 hover:text-white'
              : 'bg-white hover:bg-slate-100 border-slate-200 text-slate-700 hover:text-slate-900 shadow-xs'
          }`}
        >
          <ArrowLeft className="w-3.5 h-3.5" />
          <span>All Labs</span>
        </button>

        <div className={`h-5 w-px hidden sm:block ${isDarkMode ? 'bg-slate-800' : 'bg-slate-200'}`} />

        <div className="flex items-center gap-2.5 min-w-0">
          <div
            className={`w-8 h-8 rounded-lg border flex items-center justify-center shrink-0 ${
              isDarkMode ? 'bg-slate-900 border-slate-800' : 'bg-white border-slate-200 shadow-xs'
            }`}
          >
            {getSimIcon(simId)}
          </div>
          <div className="min-w-0">
            <div className="flex items-center gap-2 min-w-0">
              <h1 className="text-sm sm:text-base font-extrabold tracking-tight truncate m-0">
                {title}
              </h1>
              {voltage && (
                <span
                  className={`hidden md:inline-flex px-2 py-0.5 rounded-md text-[10px] font-mono font-semibold border shrink-0 ${
                    isDarkMode
                      ? 'bg-slate-900 text-slate-300 border-slate-800'
                      : 'bg-white text-slate-600 border-slate-200'
                  }`}
                >
                  {voltage}
                </span>
              )}
            </div>
            {standards.length > 0 && (
              <div className="hidden sm:flex items-center gap-1.5 mt-0.5">
                {standards.slice(0, 2).map((st) => (
                  <span
                    key={st}
                    className={`text-[10px] font-mono ${isDarkMode ? 'text-slate-400' : 'text-slate-500'}`}
                  >
                    {st}
                  </span>
                ))}
              </div>
            )}
          </div>
        </div>
      </div>

      {/* Right: Engine Controls + Help */}
      <div className="flex items-center gap-2 shrink-0">
        {showEngineControls && onToggleRunning && (
          <button
            type="button"
            onClick={onToggleRunning}
            className={`h-8 px-3.5 rounded-lg text-xs font-bold flex items-center gap-1.5 cursor-pointer transition-all border-none ${
              isRunning
                ? 'bg-emerald-500 hover:bg-emerald-400 text-slate-950 shadow-xs'
                : 'bg-amber-500 hover:bg-amber-400 text-slate-950 animate-pulse shadow-xs'
            }`}
          >
            {isRunning ? (
              <>
                <Pause className="w-3.5 h-3.5 fill-current" />
                <span>Pause Engine</span>
              </>
            ) : (
              <>
                <Play className="w-3.5 h-3.5 fill-current" />
                <span>Resume Engine</span>
              </>
            )}
          </button>
        )}

        {onOpenHelp && (
          <button
            type="button"
            onClick={onOpenHelp}
            className={`h-8 px-2.5 rounded-lg border text-xs font-semibold flex items-center gap-1.5 cursor-pointer transition-all ${
              isDarkMode
                ? 'bg-slate-900 hover:bg-slate-800 border-slate-700/80 text-slate-300 hover:text-white'
                : 'bg-white hover:bg-slate-100 border-slate-200 text-slate-700 hover:text-slate-900 shadow-xs'
            }`}
          >
            <HelpCircle className="w-3.5 h-3.5" />
            <span className="hidden sm:inline">SOP / Help</span>
          </button>
        )}
      </div>
    </div>
  );
};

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
  simSpeed?: number;
  onChangeSimSpeed?: (speed: number) => void;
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
  simSpeed = 1,
  onChangeSimSpeed,
  onBack,
  onOpenHelp,
  showEngineControls = true,
}) => {
  const speedPresets = [
    { val: 1, label: '1x', title: 'Real-Time (1x)' },
    { val: 0.5, label: '0.5x', title: '2x Slow Motion' },
    { val: 0.25, label: '0.25x', title: '4x Slow Motion' },
    { val: 0.1, label: '0.1x', title: '10x Slow Motion' },
    { val: 0.02, label: '0.02x', title: '50x Ultra Slow' },
    { val: 0.005, label: '0.005x', title: '200x Microscope' },
  ];
  return (
    <div
      className={`w-full border-b px-3 sm:px-5 h-10 flex items-center justify-between gap-2 shrink-0 transition-colors ${
        isDarkMode
          ? 'bg-[#0b1220] border-slate-800/90 text-slate-100'
          : 'bg-slate-50/95 border-slate-200 text-slate-900'
      }`}
    >
      {/* Left: Back + Icon + Title + Specs */}
      <div className="flex items-center gap-2.5 min-w-0">
        <button
          type="button"
          onClick={onBack}
          className={`h-7 px-2.5 rounded-md border text-[11px] font-semibold flex items-center gap-1 cursor-pointer transition-all shrink-0 ${
            isDarkMode
              ? 'bg-slate-900 hover:bg-slate-800 border-slate-700/80 text-slate-300 hover:text-white'
              : 'bg-white hover:bg-slate-100 border-slate-200 text-slate-700 hover:text-slate-900 shadow-xs'
          }`}
        >
          <ArrowLeft className="w-3 h-3" />
          <span>All Labs</span>
        </button>

        <div className={`h-4 w-px hidden sm:block ${isDarkMode ? 'bg-slate-800' : 'bg-slate-200'}`} />

        <div className="flex items-center gap-2 min-w-0">
          <div
            className={`w-6 h-6 rounded-md border flex items-center justify-center shrink-0 ${
              isDarkMode ? 'bg-slate-900 border-slate-800' : 'bg-white border-slate-200'
            }`}
          >
            {getSimIcon(simId)}
          </div>
          <h1 className="text-xs sm:text-sm font-extrabold tracking-tight truncate m-0">
            {title}
          </h1>
          {voltage && (
            <span
              className={`hidden md:inline-flex px-1.5 py-0.5 rounded text-[10px] font-mono font-semibold border shrink-0 ${
                isDarkMode
                  ? 'bg-slate-900 text-slate-300 border-slate-800'
                  : 'bg-white text-slate-600 border-slate-200'
              }`}
            >
              {voltage}
            </span>
          )}
          {standards.length > 0 && (
            <span className={`hidden xl:inline text-[10px] font-mono shrink-0 ${isDarkMode ? 'text-slate-500' : 'text-slate-400'}`}>
              · {standards.slice(0, 2).join(' · ')}
            </span>
          )}
        </div>
      </div>

      {/* Right: Speed Selector + Engine Controls + Help */}
      <div className="flex items-center gap-1.5 shrink-0">
        {onChangeSimSpeed && (
          <div
            className={`hidden md:flex h-7 px-1.5 items-center gap-0.5 rounded-md border font-mono ${
              isDarkMode
                ? 'bg-[#070b14] border-amber-500/40'
                : 'bg-white border-slate-200'
            }`}
            title="Simulation Slow-Motion & Ultra-Slow Speed"
          >
            <Gauge className="w-3 h-3 text-amber-500 mr-0.5 shrink-0" />
            {speedPresets.map((sp) => (
              <button
                key={sp.val}
                type="button"
                onClick={() => onChangeSimSpeed(sp.val)}
                title={sp.title}
                className={`px-1.5 py-0.5 rounded text-[10px] font-bold transition-all cursor-pointer border-none ${
                  simSpeed === sp.val
                    ? 'bg-amber-400 text-slate-950'
                    : isDarkMode
                      ? 'bg-transparent text-amber-200/80 hover:text-white hover:bg-amber-950/60'
                      : 'bg-transparent text-slate-600 hover:text-slate-900 hover:bg-slate-100'
                }`}
              >
                {sp.label}
              </button>
            ))}
          </div>
        )}

        {showEngineControls && onToggleRunning && (
          <button
            type="button"
            onClick={onToggleRunning}
            className={`h-7 px-3 rounded-md text-[11px] font-bold flex items-center gap-1.5 cursor-pointer transition-all border-none ${
              isRunning
                ? 'bg-emerald-500 hover:bg-emerald-400 text-slate-950'
                : 'bg-amber-500 hover:bg-amber-400 text-slate-950 animate-pulse'
            }`}
          >
            {isRunning ? (
              <>
                <Pause className="w-3 h-3 fill-current" />
                <span>Pause</span>
              </>
            ) : (
              <>
                <Play className="w-3 h-3 fill-current" />
                <span>Resume</span>
              </>
            )}
          </button>
        )}

        {onOpenHelp && (
          <button
            type="button"
            onClick={onOpenHelp}
            className={`h-7 px-2.5 rounded-md border text-[11px] font-semibold flex items-center gap-1 cursor-pointer transition-all ${
              isDarkMode
                ? 'bg-slate-900 hover:bg-slate-800 border-slate-700/80 text-slate-300 hover:text-white'
                : 'bg-white hover:bg-slate-100 border-slate-200 text-slate-700 hover:text-slate-900'
            }`}
          >
            <HelpCircle className="w-3 h-3" />
            <span className="hidden sm:inline">SOP / Help</span>
          </button>
        )}
      </div>
    </div>
  );
};

import React, { useState, useEffect } from 'react';
import { ShieldAlert, Cpu, Activity, Clock, Layers, Sparkles, AlertCircle } from 'lucide-react';

interface HeaderProps {
  isBackendConnected: boolean;
  totalConflicts: number;
  onQuickReset: () => void;
  isSimulated?: boolean;
}

export const Header: React.FC<HeaderProps> = ({
  isBackendConnected,
  totalConflicts,
  onQuickReset,
  isSimulated = false,
}) => {
  const [time, setTime] = useState(new Date().toLocaleTimeString());

  useEffect(() => {
    const timer = setInterval(() => {
      setTime(new Date().toLocaleTimeString());
    }, 1000);
    return () => clearInterval(timer);
  }, []);

  return (
    <header className="bg-[#0b1329] border-b border-rail-border/80 px-4 py-2.5 flex flex-wrap items-center justify-between gap-3 shadow-lg relative z-20">
      {/* Brand & Project Identity */}
      <div className="flex items-center gap-3">
        <div className="w-10 h-10 rounded-lg bg-gradient-to-tr from-sky-600 via-cyan-500 to-emerald-400 p-0.5 shadow-md flex items-center justify-center">
          <div className="w-full h-full bg-[#070b14] rounded-[7px] flex items-center justify-center">
            <Cpu className="w-5 h-5 text-cyan-400" />
          </div>
        </div>
        <div>
          <div className="flex items-center gap-2">
            <h1 className="text-lg font-bold tracking-wider text-white flex items-center gap-1.5">
              YATRA NOVA
              <span className="text-[10px] font-semibold px-2 py-0.5 rounded bg-sky-500/20 text-sky-300 border border-sky-500/30 uppercase tracking-widest">
                AI Traffic Decision Support
              </span>
            </h1>
          </div>
          <p className="text-xs text-slate-400 font-mono flex items-center gap-2">
            <span>SIH25022</span>
            <span className="text-slate-600">•</span>
            <span>Team Vision Coders</span>
            <span className="text-slate-600">•</span>
            <span>IILM University</span>
          </p>
        </div>
      </div>

      {/* Persistent Prototype & Regulatory Disclaimer */}
      <div className="hidden xl:flex items-center gap-2 px-3 py-1 rounded bg-[#070b14] border border-rail-border text-[11px] font-mono text-slate-300">
        <AlertCircle className="w-3.5 h-3.5 text-amber-400 shrink-0" />
        <span>Simulation Prototype — Decision Support Only (Not directly connected to live signalling)</span>
      </div>

      {/* Section & Status Controls */}
      <div className="flex items-center gap-3">
        {/* Conflict Status Pill */}
        {totalConflicts > 0 ? (
          <div className="flex items-center gap-1.5 px-2.5 py-1 rounded-md bg-rose-500/20 border border-rose-500/40 text-rose-300 text-xs font-semibold animate-pulse font-mono">
            <ShieldAlert className="w-3.5 h-3.5 text-rose-400" />
            <span>{totalConflicts} PREDICTED CONFLICT{totalConflicts > 1 ? 'S' : ''}</span>
          </div>
        ) : (
          <div className="flex items-center gap-1.5 px-2.5 py-1 rounded-md bg-emerald-500/10 border border-emerald-500/30 text-emerald-300 text-xs font-semibold font-mono">
            <Activity className="w-3.5 h-3.5 text-emerald-400" />
            <span>0 ACTIVE CONFLICTS (ALL RESOLVED)</span>
          </div>
        )}

        {/* Backend Connectivity Status */}
        <div className="flex items-center gap-1.5 px-2.5 py-1 rounded-md bg-[#131e36] border border-rail-border text-xs font-mono">
          <span className={`w-2 h-2 rounded-full ${isBackendConnected ? 'bg-emerald-400 shadow-[0_0_8px_#10b981]' : 'bg-amber-400'}`}></span>
          <span className="text-slate-300">{isBackendConnected ? 'ENGINE: LIVE (FASTAPI)' : 'ENGINE: LOCAL HYBRID'}</span>
        </div>

        {/* OCC Clock */}
        <div className="flex items-center gap-1.5 px-3 py-1 rounded-md bg-[#070b14] border border-rail-border text-xs font-mono text-cyan-300 shadow-inner">
          <Clock className="w-3.5 h-3.5 text-cyan-400" />
          <span>{time}</span>
        </div>

        {/* Reset Button */}
        <button
          onClick={onQuickReset}
          title="Reset to Baseline Timetable State"
          className="px-2.5 py-1 rounded bg-slate-800 hover:bg-slate-700 text-slate-300 hover:text-white border border-slate-700 text-xs font-medium transition-colors flex items-center gap-1"
        >
          <Sparkles className="w-3 h-3 text-sky-400" />
          <span>Reset</span>
        </button>
      </div>
    </header>
  );
};

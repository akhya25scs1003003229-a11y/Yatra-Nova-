import React from 'react';
import { Conflict } from '../types';
import { ShieldAlert, AlertTriangle, Clock, ArrowRight, CheckCircle, Sparkles } from 'lucide-react';

interface LiveAlertsPanelProps {
  conflicts: Conflict[];
  onTriggerScenario: (scenarioPreset: string) => void;
}

export const LiveAlertsPanel: React.FC<LiveAlertsPanelProps> = ({
  conflicts,
  onTriggerScenario,
}) => {
  const getScenarioForConflict = (conflict: Conflict): string => {
    if (conflict.location_id === 'TRK_2' || conflict.id.includes('BLK_TRK_2')) return 'BLOCK_TRACK_2';
    if (conflict.train_ids.includes('T03') || conflict.location_id === 'TRK_5' || conflict.location_id === 'JCT_2') return 'DELAY_T03';
    return 'PRIORITIZE_T01';
  };

  return (
    <div className="bg-[#0b1329] border border-rail-border rounded-xl p-4 shadow-lg flex flex-col h-full">
      <div className="flex items-center justify-between gap-2 pb-3 border-b border-rail-border/80">
        <div className="flex items-center gap-2">
          <div className="p-1.5 rounded-md bg-rose-500/20 text-rose-400">
            <ShieldAlert className="w-4 h-4" />
          </div>
          <div>
            <h3 className="text-xs font-bold font-mono tracking-wider text-white uppercase">
              Live Conflict & Headway Alerts
            </h3>
            <p className="text-[11px] text-slate-400">Deterministic Safety Interlocking Monitor</p>
          </div>
        </div>
        <span className={`px-2 py-0.5 rounded text-[10px] font-mono font-bold border ${
          conflicts.length > 0
            ? 'bg-rose-500/20 text-rose-300 border-rose-500/30'
            : 'bg-emerald-500/20 text-emerald-300 border-emerald-500/30'
        }`}>
          {conflicts.length} {conflicts.length === 1 ? 'CONFLICT' : 'CONFLICTS'}
        </span>
      </div>

      <div className="flex-1 overflow-y-auto space-y-3 pt-3 pr-1">
        {conflicts.length === 0 ? (
          <div className="h-full flex flex-col items-center justify-center p-6 text-center text-slate-400">
            <div className="w-12 h-12 rounded-full bg-emerald-500/10 border border-emerald-500/30 flex items-center justify-center text-emerald-400 mb-3">
              <CheckCircle className="w-6 h-6" />
            </div>
            <h4 className="text-sm font-semibold text-slate-200">Zero Active Conflicts</h4>
            <p className="text-xs text-slate-400 mt-1 max-w-xs">
              All 12 trains operating within safe section headway limits. Interlocking verified clear.
            </p>
          </div>
        ) : (
          conflicts.map((conflict) => {
            const targetScenario = getScenarioForConflict(conflict);
            return (
              <div
                key={conflict.id}
                className="p-3 rounded-lg bg-[#070b14] border border-rose-500/40 hover:border-rose-500 transition-all relative overflow-hidden group shadow-sm"
              >
                <div className="flex items-start justify-between gap-2 mb-1.5">
                  <div className="flex items-center gap-1.5">
                    <span className="px-1.5 py-0.5 rounded text-[9px] font-mono font-extrabold bg-rose-600 text-white tracking-widest uppercase">
                      {conflict.severity}
                    </span>
                    <span className="text-xs font-bold text-slate-200 font-mono">
                      {conflict.location_name}
                    </span>
                  </div>
                  <div className="flex items-center gap-1 text-[11px] text-amber-400 font-mono font-semibold bg-amber-500/10 px-2 py-0.5 rounded border border-amber-500/20">
                    <Clock className="w-3 h-3" />
                    <span>ETA: {Math.round(conflict.time_to_conflict_sec)}s</span>
                  </div>
                </div>

                {/* Trains involved */}
                <div className="text-xs font-mono text-cyan-300 font-semibold mb-1 flex items-center gap-1.5">
                  <span>{conflict.train_names.join(' ↔ ')}</span>
                </div>

                {/* Conflict description */}
                <p className="text-[11px] text-slate-400 mb-2 leading-relaxed">
                  {conflict.description}
                </p>

                {/* Recommended summary & quick action */}
                <div className="pt-2 border-t border-slate-800 flex items-center justify-between gap-2">
                  <div className="text-[10px] text-emerald-400 font-medium truncate flex-1">
                    💡 {conflict.recommended_action_summary}
                  </div>
                  <button
                    onClick={() => onTriggerScenario(targetScenario)}
                    className="px-2 py-1 rounded bg-sky-600/80 hover:bg-sky-500 text-white text-[10px] font-semibold font-mono flex items-center gap-1 transition-colors shrink-0 shadow-sm"
                  >
                    <Sparkles className="w-3 h-3" />
                    <span>Auto-Resolve</span>
                    <ArrowRight className="w-3 h-3" />
                  </button>
                </div>
              </div>
            );
          })
        )}
      </div>
    </div>
  );
};

import React from 'react';
import { BeforeAfterKPIs } from '../types';
import {
  ArrowRight,
  TrendingDown,
  TrendingUp,
  ShieldCheck,
  Zap,
  Clock,
  Gauge,
  Hourglass,
  Sparkles,
  AlertCircle,
  Info,
} from 'lucide-react';

interface BeforeAfterComparisonProps {
  beforeAfter: BeforeAfterKPIs;
  scenarioName?: string;
}

export const BeforeAfterComparison: React.FC<BeforeAfterComparisonProps> = ({
  beforeAfter,
  scenarioName,
}) => {
  const { before, after } = beforeAfter;

  const rows = [
    {
      id: 'delay',
      label: 'Average Simulated Delay',
      beforeVal: `${before.avg_delay_minutes} min`,
      afterVal: `${after.avg_delay_minutes} min`,
      delta: `${beforeAfter.delta_delay_pct}%`,
      isImprovement: beforeAfter.delta_delay_minutes <= 0,
      icon: Clock,
      unit: 'minutes',
      beforeRaw: before.avg_delay_minutes,
      afterRaw: after.avg_delay_minutes,
    },
    {
      id: 'conflicts',
      label: 'Active Space-Time Conflicts',
      beforeVal: `${before.active_conflicts} initial`,
      afterVal: `${after.active_conflicts} remaining`,
      delta: `${beforeAfter.delta_conflicts} resolved`,
      isImprovement: beforeAfter.delta_conflicts <= 0,
      icon: ShieldCheck,
      unit: 'conflicts',
      beforeRaw: before.active_conflicts,
      afterRaw: after.active_conflicts,
    },
    {
      id: 'throughput',
      label: 'Simulated Section Throughput',
      beforeVal: `${before.throughput_trains_per_hour} tph`,
      afterVal: `${after.throughput_trains_per_hour} tph`,
      delta: `+${beforeAfter.delta_throughput_pct}%`,
      isImprovement: beforeAfter.delta_throughput >= 0,
      icon: Zap,
      unit: 'trains/hr',
      beforeRaw: before.throughput_trains_per_hour,
      afterRaw: after.throughput_trains_per_hour,
    },
    {
      id: 'wait',
      label: 'Simulated Train Dwell / Stoppage',
      beforeVal: `${before.avg_waiting_time_minutes} min`,
      afterVal: `${after.avg_waiting_time_minutes} min`,
      delta: `${beforeAfter.delta_waiting_time}m`,
      isImprovement: beforeAfter.delta_waiting_time <= 0,
      icon: Hourglass,
      unit: 'minutes',
      beforeRaw: before.avg_waiting_time_minutes,
      afterRaw: after.avg_waiting_time_minutes,
    },
    {
      id: 'ontime',
      label: 'Simulated Headway Constraint Compliance',
      beforeVal: `${before.safety_index_pct}%`,
      afterVal: `${after.safety_index_pct}%`,
      delta: `+${(after.safety_index_pct - before.safety_index_pct).toFixed(1)}%`,
      isImprovement: after.safety_index_pct >= before.safety_index_pct,
      icon: Gauge,
      unit: '%',
      beforeRaw: before.safety_index_pct,
      afterRaw: after.safety_index_pct,
    },
  ];

  return (
    <div className="bg-[#0b1329] border border-rail-border rounded-xl p-4 shadow-xl flex flex-col gap-3.5">
      {/* Header */}
      <div className="flex items-center justify-between gap-2 pb-2.5 border-b border-rail-border/80">
        <div className="flex items-center gap-2">
          <div className="p-1.5 rounded-md bg-sky-500/20 text-sky-400">
            <Sparkles className="w-4 h-4" />
          </div>
          <div>
            <h3 className="text-xs font-bold font-mono tracking-wider text-white uppercase flex items-center gap-2">
              Optimization Impact Analysis (Before vs After)
            </h3>
            <p className="text-[11px] text-slate-400">
              {scenarioName || 'Simulated Operational Trajectory Comparison'}
            </p>
          </div>
        </div>
        <div
          title="Illustrative estimate based on simulated train holding and braking events; not measured railway data."
          className="text-[10px] font-mono text-slate-400 bg-[#070b14] px-2.5 py-1 rounded border border-rail-border hidden sm:flex items-center gap-1.5 cursor-help"
        >
          <Zap className="w-3 h-3 text-amber-400" />
          <span>Estimated Simulation Energy Impact: <strong className="text-emerald-400">{beforeAfter.energy_saved_kwh} kWh</strong></span>
        </div>
      </div>

      {/* Side-by-side Comparative Cards */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
        {/* BEFORE CARD */}
        <div className="p-3.5 rounded-lg bg-[#0d1424] border border-slate-700/80 flex flex-col gap-2">
          <div className="flex items-center justify-between pb-1.5 border-b border-slate-800">
            <span className="text-xs font-bold font-mono text-slate-300 uppercase tracking-wider flex items-center gap-1.5">
              <span className="w-2 h-2 rounded-full bg-slate-500"></span>
              BEFORE (Unmanaged / Reactive)
            </span>
            <span className="text-[10px] font-mono px-2 py-0.5 rounded bg-slate-800 text-slate-400">
              Unresolved Baseline State
            </span>
          </div>

          <div className="grid grid-cols-3 gap-2 py-1 text-center">
            <div className="p-2 rounded bg-[#070b14]">
              <div className="text-[10px] font-mono text-slate-400">Avg Delay</div>
              <div className="text-sm font-bold font-mono text-rose-400">{before.avg_delay_minutes} min</div>
            </div>
            <div className="p-2 rounded bg-[#070b14]">
              <div className="text-[10px] font-mono text-slate-400">Conflicts</div>
              <div className="text-sm font-bold font-mono text-rose-400">{before.active_conflicts} Active</div>
            </div>
            <div className="p-2 rounded bg-[#070b14]">
              <div className="text-[10px] font-mono text-slate-400">Throughput</div>
              <div className="text-sm font-bold font-mono text-slate-200">{before.throughput_trains_per_hour} tph</div>
            </div>
          </div>
        </div>

        {/* AFTER CARD */}
        <div className="p-3.5 rounded-lg bg-gradient-to-br from-[#0d233a] to-[#0a1829] border border-emerald-500/40 flex flex-col gap-2 shadow-inner">
          <div className="flex items-center justify-between pb-1.5 border-b border-emerald-500/20">
            <span className="text-xs font-bold font-mono text-emerald-300 uppercase tracking-wider flex items-center gap-1.5">
              <span className="w-2 h-2 rounded-full bg-emerald-400 animate-pulse"></span>
              AFTER (Yatra Nova AI Optimized)
            </span>
            <span className="text-[10px] font-mono px-2 py-0.5 rounded bg-emerald-500/20 text-emerald-300 border border-emerald-500/30 font-bold">
              Best Feasible Plan
            </span>
          </div>

          <div className="grid grid-cols-3 gap-2 py-1 text-center">
            <div className="p-2 rounded bg-[#070b14] border border-emerald-500/20">
              <div className="text-[10px] font-mono text-slate-400">Avg Delay</div>
              <div className="text-sm font-bold font-mono text-emerald-400">{after.avg_delay_minutes} min</div>
            </div>
            <div className="p-2 rounded bg-[#070b14] border border-emerald-500/20">
              <div className="text-[10px] font-mono text-slate-400">Conflicts</div>
              <div className="text-sm font-bold font-mono text-emerald-400">{after.active_conflicts} Remaining</div>
            </div>
            <div className="p-2 rounded bg-[#070b14] border border-emerald-500/20">
              <div className="text-[10px] font-mono text-slate-400">Throughput</div>
              <div className="text-sm font-bold font-mono text-cyan-300">{after.throughput_trains_per_hour} tph</div>
            </div>
          </div>
        </div>
      </div>

      {/* Detailed Metric Delta Rows */}
      <div className="space-y-2 pt-1">
        {rows.map((row) => {
          const Icon = row.icon;
          return (
            <div
              key={row.id}
              className="p-2.5 rounded-lg bg-[#070b14] border border-rail-border flex items-center justify-between gap-3 text-xs"
            >
              <div className="flex items-center gap-2.5 min-w-[220px]">
                <Icon className="w-4 h-4 text-sky-400 shrink-0" />
                <span className="font-medium text-slate-300 truncate">{row.label}</span>
              </div>

              <div className="flex items-center gap-4 font-mono">
                {/* Before value */}
                <span className="text-slate-400 line-through text-[11px]">
                  {row.beforeVal}
                </span>

                <ArrowRight className="w-3.5 h-3.5 text-slate-600" />

                {/* After value */}
                <span className="font-bold text-white text-xs">
                  {row.afterVal}
                </span>

                {/* Delta Badge */}
                <span
                  className={`px-2 py-0.5 rounded text-[10px] font-bold flex items-center gap-1 ${
                    row.isImprovement
                      ? 'bg-emerald-500/20 text-emerald-300 border border-emerald-500/30'
                      : 'bg-rose-500/20 text-rose-300 border border-rose-500/30'
                  }`}
                >
                  {row.isImprovement ? (
                    <TrendingDown className="w-3 h-3 text-emerald-400" />
                  ) : (
                    <TrendingUp className="w-3 h-3 text-rose-400" />
                  )}
                  {row.delta}
                </span>
              </div>
            </div>
          );
        })}
      </div>

      {/* Persistent Disclaimer */}
      <div className="text-[10px] text-slate-500 font-mono text-right flex items-center justify-end gap-1">
        <Info className="w-3 h-3 text-slate-500" />
        <span>All operational metrics shown are generated from the Yatra Nova simulation model and are not live railway data.</span>
      </div>
    </div>
  );
};

import React from 'react';
import { KPIOverview, BeforeAfterKPIs } from '../types';
import {
  Train,
  Clock,
  ShieldAlert,
  Zap,
  Gauge,
  Hourglass,
  CheckCircle2,
  TrendingDown,
  TrendingUp,
  Info,
} from 'lucide-react';

interface KpiSummaryProps {
  kpis: KPIOverview;
  beforeAfter?: BeforeAfterKPIs;
  isSimulated?: boolean;
}

export const KpiSummary: React.FC<KpiSummaryProps> = ({
  kpis,
  beforeAfter,
  isSimulated = false,
}) => {
  const cards = [
    {
      id: 'trains',
      label: 'ACTIVE TRAINS',
      value: kpis.total_trains,
      unit: 'in section',
      icon: Train,
      color: 'text-sky-400',
      bgColor: 'bg-sky-500/10 border-sky-500/20',
      tooltip: 'Total scheduled and moving trains inside the simulated section.',
    },
    {
      id: 'delay',
      label: 'AVG SIMULATED DELAY',
      value: `${kpis.avg_delay_minutes}`,
      unit: 'min / train',
      icon: Clock,
      color: kpis.avg_delay_minutes > 10 ? 'text-rose-400' : kpis.avg_delay_minutes > 5 ? 'text-amber-400' : 'text-emerald-400',
      bgColor: kpis.avg_delay_minutes > 10 ? 'bg-rose-500/10 border-rose-500/20' : 'bg-emerald-500/10 border-emerald-500/20',
      delta: beforeAfter ? `${beforeAfter.delta_delay_pct}%` : undefined,
      deltaPositive: beforeAfter ? beforeAfter.delta_delay_minutes <= 0 : true,
      deltaIcon: TrendingDown,
      tooltip: 'Average projected train delay across the section under current dispatching strategy.',
    },
    {
      id: 'conflicts',
      label: isSimulated ? 'ACTIVE CONFLICTS' : 'INITIAL CONFLICTS',
      value: kpis.active_conflicts,
      unit: isSimulated ? 'remaining' : 'detected',
      icon: ShieldAlert,
      color: kpis.active_conflicts > 0 ? 'text-rose-400 animate-pulse' : 'text-emerald-400',
      bgColor: kpis.active_conflicts > 0 ? 'bg-rose-500/15 border-rose-500/40' : 'bg-emerald-500/10 border-emerald-500/20',
      delta: beforeAfter && beforeAfter.delta_conflicts !== 0 ? `${beforeAfter.delta_conflicts}` : undefined,
      deltaPositive: beforeAfter ? beforeAfter.delta_conflicts <= 0 : true,
      deltaIcon: TrendingDown,
      tooltip: 'Deterministic space-time diamond and single-track headway conflicts evaluated in simulation.',
    },
    {
      id: 'throughput',
      label: 'SIMULATED THROUGHPUT',
      value: `${kpis.throughput_trains_per_hour}`,
      unit: 'trains / hr',
      icon: Zap,
      color: 'text-cyan-400',
      bgColor: 'bg-cyan-500/10 border-cyan-500/20',
      delta: beforeAfter && beforeAfter.delta_throughput !== 0 ? `+${beforeAfter.delta_throughput_pct}%` : undefined,
      deltaPositive: true,
      deltaIcon: TrendingUp,
      tooltip: 'Simulated section throughput capacity derived from track headway clearing velocity.',
    },
    {
      id: 'utilization',
      label: 'SIMULATED TRACK LOAD',
      value: `${kpis.track_utilization_pct}%`,
      unit: 'capacity load',
      icon: Gauge,
      color: kpis.track_utilization_pct > 85 ? 'text-amber-400' : 'text-sky-300',
      bgColor: 'bg-slate-800/40 border-slate-700/60',
      tooltip: 'Ratio of active train line occupancy relative to section track block capacity.',
    },
    {
      id: 'waiting',
      label: 'SIMULATED DWELL / WAIT',
      value: `${kpis.avg_waiting_time_minutes}`,
      unit: 'min',
      icon: Hourglass,
      color: 'text-purple-400',
      bgColor: 'bg-purple-500/10 border-purple-500/20',
      delta: beforeAfter && beforeAfter.delta_waiting_time !== 0 ? `${beforeAfter.delta_waiting_time}m` : undefined,
      deltaPositive: beforeAfter ? beforeAfter.delta_waiting_time <= 0 : true,
      deltaIcon: TrendingDown,
      tooltip: 'Simulated average siding and platform hold dwell time per train rake.',
    },
    {
      id: 'safety',
      label: 'HEADWAY COMPLIANCE',
      value: `${kpis.safety_index_pct}%`,
      unit: 'constraint score',
      icon: CheckCircle2,
      color: 'text-emerald-400',
      bgColor: 'bg-emerald-500/10 border-emerald-500/20',
      tooltip: 'Calculated from simulated operating constraints; not a real-world safety certification.',
    },
  ];

  return (
    <div className="flex flex-col gap-1.5">
      <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-7 gap-2.5">
        {cards.map((card) => {
          const Icon = card.icon;
          const DeltaIcon = card.deltaIcon;
          return (
            <div
              key={card.id}
              title={card.tooltip}
              className={`p-3 rounded-lg border bg-[#0d1527] transition-all relative overflow-hidden shadow-sm hover:border-slate-600 ${card.bgColor}`}
            >
              <div className="flex items-center justify-between gap-1 mb-1">
                <span className="text-[9.5px] font-mono font-semibold tracking-wider text-slate-400 truncate">
                  {card.label}
                </span>
                <Icon className={`w-3.5 h-3.5 shrink-0 ${card.color}`} />
              </div>
              <div className="flex items-baseline gap-1.5 mt-0.5">
                <span className={`text-xl font-bold font-mono tracking-tight ${card.color}`}>
                  {card.value}
                </span>
                <span className="text-[10.5px] text-slate-400 truncate">{card.unit}</span>
              </div>

              {/* Delta indicator if available */}
              {card.delta && (
                <div className="mt-1 flex items-center gap-1 text-[10px] font-mono font-semibold">
                  {DeltaIcon && <DeltaIcon className={`w-3 h-3 ${card.deltaPositive ? 'text-emerald-400' : 'text-rose-400'}`} />}
                  <span className={card.deltaPositive ? 'text-emerald-400' : 'text-rose-400'}>
                    {card.delta}
                  </span>
                  <span className="text-slate-500 text-[9px]">vs pre-opt</span>
                </div>
              )}

              {isSimulated && (
                <div className="absolute top-1 right-1 w-1.5 h-1.5 rounded-full bg-cyan-400 animate-ping"></div>
              )}
            </div>
          );
        })}
      </div>

      {/* Persistent Note on simulation origin */}
      <div className="text-[10px] text-slate-500 font-mono text-right pr-1">
        * All operational metrics shown are generated from the Yatra Nova simulation model and are not live railway data.
      </div>
    </div>
  );
};

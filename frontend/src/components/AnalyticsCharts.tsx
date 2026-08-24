import React from 'react';
import {
  AreaChart,
  Area,
  BarChart,
  Bar,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  Legend,
  ResponsiveContainer,
} from 'recharts';
import { BarChart3, TrendingDown, Layers, Zap, ShieldCheck } from 'lucide-react';

interface AnalyticsChartsProps {
  analyticsData?: any;
}

export const AnalyticsCharts: React.FC<AnalyticsChartsProps> = ({ analyticsData }) => {
  const delayData = analyticsData?.delay_trajectory_60min || [
    { time: '00m', without_ai: 14.2, with_yatra_nova: 14.2 },
    { time: '10m', without_ai: 19.5, with_yatra_nova: 11.0 },
    { time: '20m', without_ai: 28.0, with_yatra_nova: 8.4 },
    { time: '30m', without_ai: 35.2, with_yatra_nova: 6.2 },
    { time: '40m', without_ai: 42.0, with_yatra_nova: 4.8 },
    { time: '50m', without_ai: 46.5, with_yatra_nova: 4.2 },
    { time: '60m', without_ai: 51.0, with_yatra_nova: 4.1 },
  ];

  const trackData = analyticsData?.track_utilization_distribution || [
    { track: 'Track 1 (NDLS-J1)', utilization_pct: 72.0 },
    { track: 'Track 2 (J1-MYJN)', utilization_pct: 91.5 },
    { track: 'Track 3 (YMFT-J1)', utilization_pct: 58.0 },
    { track: 'Track 4 (MYJN-J2)', utilization_pct: 68.4 },
    { track: 'Track 5 (J2-PGWT)', utilization_pct: 79.0 },
    { track: 'Track 6 (J2-NOLG)', utilization_pct: 64.0 },
    { track: 'Loop 1 (J1 Siding)', utilization_pct: 42.0 },
    { track: 'Loop 2 (J2 Siding)', utilization_pct: 35.0 },
  ];

  const categoryData = analyticsData?.train_type_breakdown || [
    { type: 'Superfast / Vande Bharat', count: 3, avg_delay: 2.6 },
    { type: 'Express Passenger', count: 4, avg_delay: 3.8 },
    { type: 'Suburban MEMU Local', count: 1, avg_delay: 5.0 },
    { type: 'Heavy Freight & Bulk', count: 3, avg_delay: 1.2 },
    { type: 'Parcel Express', count: 1, avg_delay: 0.0 },
  ];

  return (
    <div className="flex flex-col gap-4">
      {/* Top 2 charts */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-4">
        {/* Chart 1: Delay Trajectory Area Chart */}
        <div className="bg-[#0b1329] border border-rail-border rounded-xl p-4 shadow-lg flex flex-col">
          <div className="flex items-center justify-between gap-2 mb-3 pb-2 border-b border-rail-border/80">
            <div className="flex items-center gap-2">
              <TrendingDown className="w-4 h-4 text-emerald-400" />
              <div>
                <h4 className="text-xs font-bold font-mono tracking-wider text-white uppercase">
                  60-Min Delay Ripple Trajectory
                </h4>
                <p className="text-[11px] text-slate-400">Yatra Nova AI Optimization vs Reactive Baseline</p>
              </div>
            </div>
            <span className="text-[10px] font-mono px-2 py-0.5 rounded bg-emerald-500/20 text-emerald-300 border border-emerald-500/30 font-bold">
              -91.9% Cascading Delay
            </span>
          </div>

          <div className="h-64 w-full">
            <ResponsiveContainer width="100%" height="100%">
              <AreaChart data={delayData} margin={{ top: 10, right: 20, left: -10, bottom: 0 }}>
                <defs>
                  <linearGradient id="colorWithAi" x1="0" y1="0" x2="0" y2="1">
                    <stop offset="5%" stopColor="#10b981" stopOpacity={0.4} />
                    <stop offset="95%" stopColor="#10b981" stopOpacity={0} />
                  </linearGradient>
                  <linearGradient id="colorWithoutAi" x1="0" y1="0" x2="0" y2="1">
                    <stop offset="5%" stopColor="#ef4444" stopOpacity={0.3} />
                    <stop offset="95%" stopColor="#ef4444" stopOpacity={0} />
                  </linearGradient>
                </defs>
                <CartesianGrid strokeDasharray="3 3" stroke="#1f293d" />
                <XAxis dataKey="time" stroke="#64748b" tick={{ fontSize: 10, fill: '#94a3b8' }} />
                <YAxis stroke="#64748b" tick={{ fontSize: 10, fill: '#94a3b8' }} unit="m" />
                <Tooltip
                  contentStyle={{ backgroundColor: '#070b14', borderColor: '#1f2e4d', borderRadius: 8, fontSize: 11 }}
                  labelStyle={{ color: '#38bdf8', fontFamily: 'monospace' }}
                />
                <Legend wrapperStyle={{ fontSize: 11, paddingTop: 6 }} />
                <Area
                  type="monotone"
                  dataKey="without_ai"
                  name="Without Optimization (Cascading Delay)"
                  stroke="#ef4444"
                  strokeWidth={2}
                  fillOpacity={1}
                  fill="url(#colorWithoutAi)"
                />
                <Area
                  type="monotone"
                  dataKey="with_yatra_nova"
                  name="With Yatra Nova AI (Controlled Schedule)"
                  stroke="#10b981"
                  strokeWidth={2.5}
                  fillOpacity={1}
                  fill="url(#colorWithAi)"
                />
              </AreaChart>
            </ResponsiveContainer>
          </div>
        </div>

        {/* Chart 2: Track Capacity Load Bar Chart */}
        <div className="bg-[#0b1329] border border-rail-border rounded-xl p-4 shadow-lg flex flex-col">
          <div className="flex items-center justify-between gap-2 mb-3 pb-2 border-b border-rail-border/80">
            <div className="flex items-center gap-2">
              <Layers className="w-4 h-4 text-cyan-400" />
              <div>
                <h4 className="text-xs font-bold font-mono tracking-wider text-white uppercase">
                  Section Track Capacity Utilization (%)
                </h4>
                <p className="text-[11px] text-slate-400">Bottleneck & Siding Load Distribution</p>
              </div>
            </div>
            <span className="text-[10px] font-mono px-2 py-0.5 rounded bg-sky-500/20 text-sky-300 border border-sky-500/30">
              8 Segments Monitored
            </span>
          </div>

          <div className="h-64 w-full">
            <ResponsiveContainer width="100%" height="100%">
              <BarChart data={trackData} margin={{ top: 10, right: 20, left: -10, bottom: 25 }}>
                <CartesianGrid strokeDasharray="3 3" stroke="#1f293d" />
                <XAxis
                  dataKey="track"
                  stroke="#64748b"
                  tick={{ fontSize: 9, fill: '#94a3b8' }}
                  angle={-20}
                  textAnchor="end"
                />
                <YAxis stroke="#64748b" tick={{ fontSize: 10, fill: '#94a3b8' }} unit="%" domain={[0, 100]} />
                <Tooltip
                  contentStyle={{ backgroundColor: '#070b14', borderColor: '#1f2e4d', borderRadius: 8, fontSize: 11 }}
                  labelStyle={{ color: '#38bdf8', fontFamily: 'monospace' }}
                />
                <Bar dataKey="utilization_pct" name="Capacity Load (%)" fill="#0284c7" radius={[4, 4, 0, 0]} />
              </BarChart>
            </ResponsiveContainer>
          </div>
        </div>
      </div>

      {/* Fleet Delay Table */}
      <div className="bg-[#0b1329] border border-rail-border rounded-xl p-4 shadow-lg">
        <div className="flex items-center justify-between pb-3 mb-3 border-b border-rail-border">
          <div className="flex items-center gap-2">
            <BarChart3 className="w-4 h-4 text-purple-400" />
            <h4 className="text-xs font-bold font-mono tracking-wider text-white uppercase">
              Train Category Performance & On-Time Adherence
            </h4>
          </div>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-3">
          {categoryData.map((cat: any, idx: number) => (
            <div key={idx} className="p-3 rounded-lg bg-[#070b14] border border-rail-border">
              <div className="text-[11px] font-bold text-slate-200 truncate mb-1">
                {cat.type}
              </div>
              <div className="flex items-center justify-between text-xs font-mono text-slate-400">
                <span>Active Rakes: <strong className="text-white">{cat.count}</strong></span>
                <span className="text-emerald-400 font-semibold">Avg: +{cat.avg_delay}m</span>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};

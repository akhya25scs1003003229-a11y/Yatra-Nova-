import React, { useEffect, useState } from 'react';
import { AnalyticsCharts } from '../components/AnalyticsCharts';
import { RailwayApiService } from '../services/api';
import {
  BarChart3,
  TrendingUp,
  Zap,
  Leaf,
  ShieldCheck,
  Award,
  Layers,
} from 'lucide-react';

export const AnalyticsPage: React.FC = () => {
  const [analyticsData, setAnalyticsData] = useState<any>(null);

  useEffect(() => {
    RailwayApiService.getAnalytics().then(setAnalyticsData);
  }, []);

  return (
    <div className="flex flex-col gap-5 p-4 max-w-[1700px] mx-auto">
      {/* Header Banner */}
      <div className="bg-[#0b1329] border border-rail-border rounded-xl p-5 shadow-xl flex flex-wrap items-center justify-between gap-4">
        <div>
          <h2 className="text-base font-bold text-white flex items-center gap-2 font-mono">
            <BarChart3 className="w-5 h-5 text-purple-400" />
            SECTION PERFORMANCE ANALYTICS & THROUGHPUT BENCHMARKS
          </h2>
          <p className="text-xs text-slate-400 mt-0.5">
            Delhi-Agra Trunk Corridor (NCR) • Empirical Sectional Simulation Analysis
          </p>
        </div>
      </div>

      {/* High-Level Impact Metric Cards */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-3">
        <div className="p-4 rounded-xl bg-[#0b1329] border border-emerald-500/30 flex items-center gap-3.5 shadow-md">
          <div className="p-3 rounded-lg bg-emerald-500/10 text-emerald-400">
            <TrendingUp className="w-6 h-6" />
          </div>
          <div>
            <div className="text-[10px] font-mono text-slate-400 uppercase">Section Throughput Gain</div>
            <div className="text-xl font-bold font-mono text-emerald-400">+35.8%</div>
            <div className="text-[10px] text-slate-500 font-mono">16.5 → 22.4 Trains/Hour</div>
          </div>
        </div>

        <div className="p-4 rounded-xl bg-[#0b1329] border border-sky-500/30 flex items-center gap-3.5 shadow-md">
          <div className="p-3 rounded-lg bg-sky-500/10 text-sky-400">
            <Zap className="w-6 h-6" />
          </div>
          <div>
            <div className="text-[10px] font-mono text-slate-400 uppercase">Cascading Delay Ripple Reduction</div>
            <div className="text-xl font-bold font-mono text-sky-400">-71.1%</div>
            <div className="text-[10px] text-slate-500 font-mono">14.2m → 4.1m Average Delay</div>
          </div>
        </div>

        <div className="p-4 rounded-xl bg-[#0b1329] border border-amber-500/30 flex items-center gap-3.5 shadow-md">
          <div className="p-3 rounded-lg bg-amber-500/10 text-amber-400">
            <Leaf className="w-6 h-6" />
          </div>
          <div>
            <div className="text-[10px] font-mono text-slate-400 uppercase">Traction Energy Saved</div>
            <div className="text-xl font-bold font-mono text-amber-400">160 kWh / cycle</div>
            <div className="text-[10px] text-slate-500 font-mono">Eliminates Unnecessary Emergency Braking</div>
          </div>
        </div>

        <div className="p-4 rounded-xl bg-[#0b1329] border border-cyan-500/30 flex items-center gap-3.5 shadow-md">
          <div className="p-3 rounded-lg bg-cyan-500/10 text-cyan-400">
            <ShieldCheck className="w-6 h-6" />
          </div>
          <div>
            <div className="text-[10px] font-mono text-slate-400 uppercase">Safety Compliance Index</div>
            <div className="text-xl font-bold font-mono text-cyan-400">99.8%</div>
            <div className="text-[10px] text-slate-500 font-mono">Zero Diamond Headway Violations</div>
          </div>
        </div>
      </div>

      {/* Recharts Analytics Charts */}
      <AnalyticsCharts analyticsData={analyticsData} />

      {/* Operational Highlights */}
      <div className="bg-[#0b1329] border border-rail-border rounded-xl p-5 shadow-xl">
        <h4 className="text-xs font-bold font-mono tracking-wider text-white uppercase mb-3 flex items-center gap-2">
          <Award className="w-4 h-4 text-emerald-400" />
          Key Operational Advantages of Yatra Nova
        </h4>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-4 text-xs text-slate-300">
          <div className="p-3.5 rounded-lg bg-[#070b14] border border-rail-border">
            <strong className="text-cyan-400 block mb-1 font-mono">1. Proactive Dynamic Speed Advisory</strong>
            Rather than letting trains stop abruptly at red home signals, Yatra Nova calculates precise speed regulation (e.g. 25-45 km/h) allowing trains to cross junctions in uninterrupted "green wave" patterns.
          </div>
          <div className="p-3.5 rounded-lg bg-[#070b14] border border-rail-border">
            <strong className="text-cyan-400 block mb-1 font-mono">2. Dynamic Siding Utilization</strong>
            Automatically leverages passing loops and freight staging loops to hold low-priority traffic without causing mainline passenger gridlock.
          </div>
          <div className="p-3.5 rounded-lg bg-[#070b14] border border-rail-border">
            <strong className="text-cyan-400 block mb-1 font-mono">3. Explainable Controller Support</strong>
            Generates clear, human-understandable reasoning so traffic controllers retain full oversight and trust in the system's recommendations.
          </div>
        </div>
      </div>
    </div>
  );
};

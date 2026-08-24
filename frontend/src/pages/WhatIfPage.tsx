import React from 'react';
import { SimulationResponse, WhatIfRequest } from '../types';
import { WhatIfSimulator } from '../components/WhatIfSimulator';
import { ExplainableRecommendation } from '../components/ExplainableRecommendation';
import { BeforeAfterComparison } from '../components/BeforeAfterComparison';
import {
  FlaskConical,
  Scale,
  Sparkles,
  CheckCircle2,
  XCircle,
  TrendingDown,
  Layers,
} from 'lucide-react';

interface WhatIfPageProps {
  state: SimulationResponse;
  onRunSimulation: (req: WhatIfRequest) => void;
  isLoading: boolean;
}

export const WhatIfPage: React.FC<WhatIfPageProps> = ({
  state,
  onRunSimulation,
  isLoading,
}) => {
  return (
    <div className="flex flex-col gap-5 p-4 max-w-[1700px] mx-auto">
      {/* Header Banner */}
      <div className="bg-gradient-to-r from-[#0b1b36] via-[#0b1329] to-[#070b14] border border-cyan-500/40 rounded-xl p-5 shadow-xl flex flex-wrap items-center justify-between gap-4">
        <div className="flex items-center gap-3.5">
          <div className="p-3 rounded-xl bg-gradient-to-tr from-sky-600 to-emerald-400 text-white shadow-md">
            <FlaskConical className="w-6 h-6" />
          </div>
          <div>
            <h2 className="text-lg font-bold text-white font-mono tracking-wide flex items-center gap-2">
              WHAT-IF DECISION SIMULATOR & STRATEGY BENCHMARK
              <span className="text-[10px] px-2 py-0.5 rounded bg-emerald-500/20 text-emerald-300 border border-emerald-500/40">
                CORE USP
              </span>
            </h2>
            <p className="text-xs text-slate-300 mt-1 max-w-2xl">
              Simulate dynamic interventions (prioritization, line blockages, delays) and observe automated conflict detection, multi-strategy Pareto evaluation, and explainable decision support.
            </p>
          </div>
        </div>
      </div>

      {/* Simulator Inputs & Selected Strategy */}
      <div className="grid grid-cols-1 xl:grid-cols-12 gap-5">
        {/* Left: What If Scenario Controller (6 Cols) */}
        <div className="xl:col-span-6 flex flex-col gap-4">
          <WhatIfSimulator
            trains={state.trains}
            tracks={state.network.tracks}
            onRunSimulation={onRunSimulation}
            isLoading={isLoading}
            activeScenario={state.scenario_name}
          />
        </div>

        {/* Right: Explainable Recommendation (6 Cols) */}
        <div className="xl:col-span-6 flex flex-col gap-4">
          <ExplainableRecommendation
            bestStrategy={state.best_strategy}
            explanation={state.explanation}
            beforeAfter={state.before_after}
            allStrategies={state.strategies}
          />
        </div>
      </div>

      {/* Multi-Strategy Evaluated Scorecard */}
      <div className="bg-[#0b1329] border border-rail-border rounded-xl p-4 shadow-xl">
        <div className="flex items-center justify-between pb-3 mb-3 border-b border-rail-border">
          <div className="flex items-center gap-2">
            <Scale className="w-4 h-4 text-cyan-400" />
            <h4 className="text-xs font-bold font-mono tracking-wider text-white uppercase">
              Evaluated Candidate Strategies & Multi-Objective Cost Breakdown
            </h4>
          </div>
          <span className="text-[10px] font-mono text-slate-400">
            Total Score = Delay Cost + Waiting Cost + Conflict Penalty - Throughput Benefit
          </span>
        </div>

        <div className="overflow-x-auto">
          <table className="w-full text-left text-xs font-mono">
            <thead className="bg-[#070b14] text-slate-400 uppercase text-[10px] border-b border-rail-border">
              <tr>
                <th className="p-3">Strategy Name</th>
                <th className="p-3">Feasibility</th>
                <th className="p-3">Delay Cost</th>
                <th className="p-3">Wait Cost</th>
                <th className="p-3">Conflict Penalty</th>
                <th className="p-3">Throughput Gain</th>
                <th className="p-3">Total Score</th>
                <th className="p-3">Status</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-800 text-slate-200">
              {state.strategies.map((strat) => (
                <tr
                  key={strat.id}
                  className={`hover:bg-[#0e172e] transition-colors ${
                    strat.is_best ? 'bg-cyan-950/30 font-bold' : ''
                  }`}
                >
                  <td className="p-3">
                    <div className="font-semibold text-white">{strat.name}</div>
                    <div className="text-[11px] text-slate-400 font-sans mt-0.5 line-clamp-1">
                      {strat.title}
                    </div>
                  </td>
                  <td className="p-3">
                    {strat.is_feasible ? (
                      <span className="flex items-center gap-1 text-emerald-400">
                        <CheckCircle2 className="w-3.5 h-3.5" /> Feasible
                      </span>
                    ) : (
                      <span className="flex items-center gap-1 text-rose-400">
                        <XCircle className="w-3.5 h-3.5" /> Infeasible
                      </span>
                    )}
                  </td>
                  <td className="p-3 text-slate-300">+{strat.delay_cost.toFixed(1)}</td>
                  <td className="p-3 text-slate-300">+{strat.waiting_cost.toFixed(1)}</td>
                  <td className="p-3 text-rose-400">+{strat.conflict_penalty.toFixed(1)}</td>
                  <td className="p-3 text-emerald-400">-{strat.throughput_benefit.toFixed(1)}</td>
                  <td className="p-3">
                    <span
                      className={`px-2 py-1 rounded text-[11px] font-bold ${
                        strat.is_best
                          ? 'bg-emerald-500/20 text-emerald-300 border border-emerald-500/40'
                          : 'bg-slate-800 text-slate-300'
                      }`}
                    >
                      {strat.total_score.toFixed(1)} pts
                    </span>
                  </td>
                  <td className="p-3">
                    {strat.is_best ? (
                      <span className="px-2 py-0.5 rounded text-[10px] bg-emerald-500/20 text-emerald-300 border border-emerald-500/40 font-bold">
                        ✓ SELECTED (BEST)
                      </span>
                    ) : (
                      <span className="text-[10px] text-slate-500">REJECTED</span>
                    )}
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>

      {/* Before vs After Visual Comparison */}
      <BeforeAfterComparison
        beforeAfter={state.before_after}
        scenarioName={state.scenario_name}
      />
    </div>
  );
};

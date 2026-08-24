import React, { useState } from 'react';
import { Strategy, ExplainabilityDetail, BeforeAfterKPIs } from '../types';
import {
  Sparkles,
  CheckCircle2,
  AlertOctagon,
  ShieldCheck,
  ChevronDown,
  ChevronUp,
  Cpu,
  ArrowRight,
  TrendingUp,
  AlertCircle,
  HelpCircle,
} from 'lucide-react';

interface ExplainableRecommendationProps {
  bestStrategy: Strategy;
  explanation: ExplainabilityDetail;
  beforeAfter: BeforeAfterKPIs;
  allStrategies: Strategy[];
}

export const ExplainableRecommendation: React.FC<ExplainableRecommendationProps> = ({
  bestStrategy,
  explanation,
  beforeAfter,
  allStrategies,
}) => {
  const [showRejected, setShowRejected] = useState(false);
  const [showCompliance, setShowCompliance] = useState(false);

  return (
    <div className="bg-[#0b1329] border border-rail-border rounded-xl p-4 shadow-xl flex flex-col gap-3.5 relative overflow-hidden">
      {/* Glow Accent */}
      <div className="absolute top-0 right-0 w-64 h-32 bg-gradient-to-bl from-emerald-500/10 via-cyan-500/5 to-transparent pointer-events-none"></div>

      {/* Header */}
      <div className="flex items-center justify-between gap-2 pb-2.5 border-b border-rail-border/80">
        <div className="flex items-center gap-2">
          <div className="p-1.5 rounded-md bg-emerald-500/20 text-emerald-400">
            <Sparkles className="w-4 h-4" />
          </div>
          <div>
            <h3 className="text-xs font-bold font-mono tracking-wider text-white uppercase flex items-center gap-2">
              Explainable Decision Support Rationale
              <span className="text-[10px] px-1.5 py-0.2 rounded bg-emerald-500/20 text-emerald-300 border border-emerald-500/30 font-bold">
                OPTIMAL PLAN SELECTED
              </span>
            </h3>
            <p className="text-[11px] text-slate-400">Simulated Multi-Objective Cost: {bestStrategy.total_score.toFixed(1)} pts</p>
          </div>
        </div>
      </div>

      {/* Primary Recommended Action Card */}
      <div className="p-3.5 rounded-lg bg-gradient-to-r from-[#0d2238] via-[#0d1e33] to-[#070b14] border border-cyan-500/40 shadow-inner">
        <div className="text-[10px] font-mono font-bold uppercase tracking-wider text-cyan-400 mb-1 flex items-center justify-between">
          <span>RECOMMENDED DISPATCH ACTION</span>
          <span className="text-[9px] text-slate-400 lowercase">subject to controller approval</span>
        </div>
        <h4 className="text-sm md:text-base font-bold text-white tracking-wide">
          {explanation.recommended_action || bestStrategy.title}
        </h4>
        <p className="text-xs text-slate-300 mt-1 leading-relaxed">
          {explanation.primary_reason}
        </p>

        {/* Action tags */}
        <div className="mt-2.5 flex flex-wrap gap-1.5">
          {bestStrategy.actions.map((act, idx) => (
            <span
              key={idx}
              className="text-[10px] font-mono px-2 py-0.5 rounded bg-sky-500/15 text-sky-200 border border-sky-500/30"
            >
              <strong>{act.type}</strong>: {act.instruction || (act.train_id ? `Train ${act.train_id}` : '')}
            </span>
          ))}
        </div>
      </div>

      {/* Key Factors - Why this strategy? */}
      <div>
        <h5 className="text-[11px] font-mono font-bold uppercase tracking-wider text-slate-300 mb-2 flex items-center gap-1.5">
          <CheckCircle2 className="w-3.5 h-3.5 text-emerald-400" />
          WHY THIS STRATEGY? (QUANTIFIED SIMULATION IMPACT)
        </h5>
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-2">
          {explanation.key_factors.map((factor, idx) => (
            <div
              key={idx}
              className="p-2.5 rounded bg-[#070b14] border border-rail-border text-xs text-slate-300 flex items-start gap-2"
            >
              <span className="leading-snug">{factor}</span>
            </div>
          ))}
        </div>
      </div>

      {/* Trade-off Analysis */}
      <div className="p-3 rounded-lg bg-[#070b14] border border-rail-border text-xs">
        <span className="text-[10px] font-mono font-bold uppercase tracking-wider text-amber-400 block mb-1">
          ⚖️ TRADE-OFF & SENSITIVITY ANALYSIS
        </span>
        <p className="text-slate-300 leading-relaxed text-[11px]">
          {explanation.trade_off_analysis}
        </p>
      </div>

      {/* Controller Advisory Note */}
      <div className="p-3 rounded-lg bg-emerald-500/10 border border-emerald-500/30 text-xs">
        <span className="text-[10px] font-mono font-bold uppercase tracking-wider text-emerald-400 flex items-center gap-1.5 mb-1">
          <AlertCircle className="w-3.5 h-3.5 text-emerald-400" />
          AUTHORIZED CONTROLLER ADVISORY & SAFETY PROTOCOL
        </span>
        <p className="text-emerald-200 leading-relaxed text-[11px] font-mono">
          {explanation.controller_advisory}
        </p>
      </div>

      {/* Rejected Alternatives Drawer */}
      <div className="border-t border-rail-border pt-2">
        <button
          onClick={() => setShowRejected(!showRejected)}
          className="w-full flex items-center justify-between text-xs font-mono text-slate-400 hover:text-slate-200 py-1 transition-colors"
        >
          <span className="flex items-center gap-1.5">
            <AlertOctagon className="w-3.5 h-3.5 text-rose-400" />
            <span>Why were alternative strategies rejected? ({explanation.rejected_alternatives.length} evaluated)</span>
          </span>
          {showRejected ? <ChevronUp className="w-4 h-4" /> : <ChevronDown className="w-4 h-4" />}
        </button>

        {showRejected && (
          <div className="mt-2 space-y-2">
            {explanation.rejected_alternatives.map((alt, idx) => (
              <div
                key={idx}
                className="p-2.5 rounded bg-[#070b14] border border-rose-500/30 text-xs"
              >
                <div className="font-semibold text-rose-300 font-mono text-[11px] mb-0.5">
                  ❌ {alt.strategy_name}
                </div>
                <div className="text-slate-400 text-[11px]">
                  <strong>Rejection Reason:</strong> {alt.rejection_reason}
                </div>
              </div>
            ))}
          </div>
        )}
      </div>

      {/* Safety Compliance Standard Check */}
      <div className="border-t border-rail-border pt-2">
        <button
          onClick={() => setShowCompliance(!showCompliance)}
          className="w-full flex items-center justify-between text-xs font-mono text-slate-400 hover:text-slate-200 py-1 transition-colors"
        >
          <span className="flex items-center gap-1.5">
            <ShieldCheck className="w-3.5 h-3.5 text-sky-400" />
            <span>Simulated Operating Constraints & Interlocking Safety Rules</span>
          </span>
          {showCompliance ? <ChevronUp className="w-4 h-4" /> : <ChevronDown className="w-4 h-4" />}
        </button>

        {showCompliance && (
          <div className="mt-2 space-y-1 bg-[#070b14] p-2.5 rounded border border-rail-border">
            {explanation.safety_compliance.map((item, idx) => (
              <div key={idx} className="text-[11px] text-slate-300 flex items-start gap-1.5">
                <span className="text-sky-400 font-bold">•</span>
                <span>{item}</span>
              </div>
            ))}
          </div>
        )}
      </div>
    </div>
  );
};

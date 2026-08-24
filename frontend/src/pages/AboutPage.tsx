import React from 'react';
import {
  Cpu,
  Layers,
  ShieldCheck,
  Scale,
  Brain,
  Sparkles,
  Users,
  Building2,
  FileCode,
  Award,
} from 'lucide-react';

export const AboutPage: React.FC = () => {
  return (
    <div className="flex flex-col gap-6 p-4 max-w-[1500px] mx-auto">
      {/* Hero Header */}
      <div className="bg-gradient-to-r from-[#0b1c3d] via-[#0d162a] to-[#070b14] border border-cyan-500/40 rounded-xl p-6 shadow-2xl relative overflow-hidden">
        <div className="flex flex-wrap items-center justify-between gap-4">
          <div>
            <span className="px-2.5 py-1 rounded bg-sky-500/20 text-sky-300 border border-sky-500/30 text-xs font-mono font-bold uppercase tracking-widest">
              Smart India Hackathon Prototype
            </span>
            <h1 className="text-2xl md:text-3xl font-extrabold text-white mt-2 font-mono tracking-wide">
              YATRA NOVA
            </h1>
            <p className="text-sm text-cyan-300 font-semibold mt-1">
              AI-Powered Precise Train Traffic Control & Explainable Decision-Support System
            </p>
            <div className="flex flex-wrap items-center gap-4 text-xs text-slate-300 font-mono mt-3">
              <span className="flex items-center gap-1.5">
                <FileCode className="w-4 h-4 text-emerald-400" />
                Problem Statement: <strong>SIH25022</strong>
              </span>
              <span>•</span>
              <span className="flex items-center gap-1.5">
                <Users className="w-4 h-4 text-sky-400" />
                Team: <strong>Vision Coders</strong>
              </span>
              <span>•</span>
              <span className="flex items-center gap-1.5">
                <Building2 className="w-4 h-4 text-amber-400" />
                College: <strong>IILM University</strong>
              </span>
            </div>
          </div>
        </div>
      </div>

      {/* Critical Product Positioning Alert */}
      <div className="p-4 rounded-xl bg-[#0d2238] border border-cyan-500/40 text-xs text-slate-200 flex items-start gap-3 shadow-md">
        <ShieldCheck className="w-5 h-5 text-cyan-400 shrink-0 mt-0.5" />
        <div className="leading-relaxed">
          <strong className="text-cyan-300 font-mono block mb-0.5">
            OPERATIONAL BOUNDARY & DECISION SUPPORT POSITIONING:
          </strong>
          Yatra Nova is designed strictly as an <strong>AI-Assisted Decision Support System</strong> for authorized railway traffic controllers. It does not directly actuate physical interlocking switches or emergency brakes. Every recommendation provides transparent, explainable trade-offs with verifiable safety constraints complying with Indian Railways G&SR standards.
        </div>
      </div>

      {/* Core Architectural Workflow */}
      <div className="bg-[#0b1329] border border-rail-border rounded-xl p-5 shadow-xl">
        <h3 className="text-xs font-bold font-mono tracking-wider text-white uppercase mb-4 flex items-center gap-2">
          <Layers className="w-4 h-4 text-cyan-400" />
          End-to-End Decision Pipeline Architecture
        </h3>

        <div className="grid grid-cols-1 md:grid-cols-4 gap-3 text-xs font-mono">
          <div className="p-3.5 rounded-lg bg-[#070b14] border border-rail-border flex flex-col gap-1.5">
            <span className="text-[10px] text-sky-400 font-bold">STAGE 1</span>
            <h4 className="font-bold text-white">Digital Section Model</h4>
            <p className="text-[11px] text-slate-400 font-sans leading-snug">
              Continuous graph representation of stations, junctions, single/double tracks, passing loops, and active train vectors.
            </p>
          </div>

          <div className="p-3.5 rounded-lg bg-[#070b14] border border-rail-border flex flex-col gap-1.5">
            <span className="text-[10px] text-rose-400 font-bold">STAGE 2</span>
            <h4 className="font-bold text-white">Deterministic Conflict Detection</h4>
            <p className="text-[11px] text-slate-400 font-sans leading-snug">
              Predicts space-time diamond crossing collisions, single-track opposing movements, and headway violations before they manifest.
            </p>
          </div>

          <div className="p-3.5 rounded-lg bg-[#070b14] border border-rail-border flex flex-col gap-1.5">
            <span className="text-[10px] text-amber-400 font-bold">STAGE 3</span>
            <h4 className="font-bold text-white">Multi-Strategy Optimizer</h4>
            <p className="text-[11px] text-slate-400 font-sans leading-snug">
              Evaluates candidate dispatch solutions (holding, speed regulation, dynamic siding reroutes) across a weighted cost objective function.
            </p>
          </div>

          <div className="p-3.5 rounded-lg bg-[#070b14] border border-rail-border flex flex-col gap-1.5">
            <span className="text-[10px] text-emerald-400 font-bold">STAGE 4</span>
            <h4 className="font-bold text-white">Explainable Recommendation</h4>
            <p className="text-[11px] text-slate-400 font-sans leading-snug">
              Synthesizes clear controller advisory with quantified reasons, rejected alternative rationales, and Before vs After comparison.
            </p>
          </div>
        </div>
      </div>

      {/* Multi-Objective Math Breakdown */}
      <div className="bg-[#0b1329] border border-rail-border rounded-xl p-5 shadow-xl flex flex-col gap-3">
        <h3 className="text-xs font-bold font-mono tracking-wider text-white uppercase flex items-center gap-2">
          <Scale className="w-4 h-4 text-purple-400" />
          Multi-Objective Cost Optimization Model
        </h3>
        <p className="text-xs text-slate-300 leading-relaxed font-mono bg-[#070b14] p-3 rounded-lg border border-rail-border">
          Total Score J = Delay Cost + Waiting Cost + Conflict Penalty - Throughput Benefit
          <br />
          <span className="text-slate-400 text-[11px]">
            where Delay Cost = &Sigma; (w<sub>p</sub> &times; &Delta;t<sub>delay</sub>), Waiting Cost = &Sigma; (c<sub>stop</sub> &times; t<sub>hold</sub>), and Conflict Penalty = N<sub>conflicts</sub> &times; 1000.
          </span>
        </p>
      </div>
    </div>
  );
};

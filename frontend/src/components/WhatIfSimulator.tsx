import React, { useState } from 'react';
import { WhatIfRequest, Train, TrackSegment, ScenarioPreset } from '../types';
import {
  FlaskConical,
  Play,
  RotateCcw,
  Sliders,
  Sparkles,
  AlertOctagon,
  Clock,
  TrainTrack,
  Zap,
  Check,
} from 'lucide-react';

interface WhatIfSimulatorProps {
  trains: Train[];
  tracks: Record<string, TrackSegment>;
  onRunSimulation: (request: WhatIfRequest) => void;
  isLoading: boolean;
  activeScenario?: string | null;
}

export const WhatIfSimulator: React.FC<WhatIfSimulatorProps> = ({
  trains,
  tracks,
  onRunSimulation,
  isLoading,
  activeScenario,
}) => {
  const [selectedPreset, setSelectedPreset] = useState<string>('PRIORITIZE_T01');
  const [selectedTrainId, setSelectedTrainId] = useState<string>('T03');
  const [addedDelay, setAddedDelay] = useState<number>(10);
  const [selectedPriority, setSelectedPriority] = useState<string>('HIGH');
  const [blockedTracks, setBlockedTracks] = useState<string[]>([]);

  const presets: ScenarioPreset[] = [
    {
      id: 'PRIORITIZE_T01',
      name: 'SCENARIO 1: Prioritize Train T01',
      tag: 'Junction J1 Conflict',
      badgeColor: 'emerald',
      description: 'Vande Bharat T01 (High-Priority Passenger) & Container Freight T02 converge at Junction J1 diamond crossing in 90 seconds.',
      preset: 'PRIORITIZE_T01',
      icon: 'TrainTrack',
    },
    {
      id: 'BLOCK_TRACK_2',
      name: 'SCENARIO 2: Block Track 2',
      tag: 'Single-Track Bottleneck',
      badgeColor: 'rose',
      description: 'Simulate rail fracture / emergency maintenance on Track 2 (J1 ↔ MYJN), invalidating primary paths.',
      preset: 'BLOCK_TRACK_2',
      icon: 'AlertOctagon',
    },
    {
      id: 'DELAY_T03',
      name: 'SCENARIO 3: Add +10 min delay to T03',
      tag: 'Cascading Ripple Effect',
      badgeColor: 'amber',
      description: 'Rajdhani T03 arrives from outer section delayed by +10 min, threatening commuter services at Junction J2.',
      preset: 'DELAY_T03',
      icon: 'Clock',
    },
    {
      id: 'RUSH_HOUR_STRESS',
      name: 'SCENARIO 4: Peak Rush Hour Stress',
      tag: 'Corridor Saturation',
      badgeColor: 'purple',
      description: 'Simulate high-density multi-train convergence across all junctions testing parallel automated headway clearing.',
      preset: 'RUSH_HOUR_STRESS',
      icon: 'Zap',
    },
  ];

  const handleSelectPreset = (presetId: string) => {
    setSelectedPreset(presetId);
    if (presetId === 'PRIORITIZE_T01') {
      setBlockedTracks([]);
      onRunSimulation({
        scenario_preset: 'PRIORITIZE_T01',
        prioritized_train_id: 'T01',
        blocked_track_ids: [],
        train_delay_adjustments: {},
        train_priority_adjustments: { T01: 'HIGH', T02: 'LOW' },
        speed_restrictions_kmh: {},
      });
    } else if (presetId === 'BLOCK_TRACK_2') {
      setBlockedTracks(['TRK_2']);
      onRunSimulation({
        scenario_preset: 'BLOCK_TRACK_2',
        blocked_track_ids: ['TRK_2'],
        train_delay_adjustments: {},
        train_priority_adjustments: {},
        speed_restrictions_kmh: {},
      });
    } else if (presetId === 'DELAY_T03') {
      setBlockedTracks([]);
      onRunSimulation({
        scenario_preset: 'DELAY_T03',
        blocked_track_ids: [],
        train_delay_adjustments: { T03: 10.0 },
        train_priority_adjustments: {},
        speed_restrictions_kmh: {},
      });
    } else if (presetId === 'RUSH_HOUR_STRESS') {
      setBlockedTracks([]);
      onRunSimulation({
        scenario_preset: 'RUSH_HOUR_STRESS',
        blocked_track_ids: [],
        train_delay_adjustments: {},
        train_priority_adjustments: {},
        speed_restrictions_kmh: {},
      });
    }
  };

  const handleRunCustomSimulation = () => {
    const delayMap: Record<string, number> = {};
    if (addedDelay > 0) {
      delayMap[selectedTrainId] = addedDelay;
    }
    const prioMap: Record<string, string> = {
      [selectedTrainId]: selectedPriority,
    };

    onRunSimulation({
      scenario_preset: 'CUSTOM',
      prioritized_train_id: selectedPriority === 'HIGH' ? selectedTrainId : null,
      blocked_track_ids: blockedTracks,
      train_delay_adjustments: delayMap,
      train_priority_adjustments: prioMap,
      speed_restrictions_kmh: {},
    });
  };

  const toggleTrackBlock = (tId: string) => {
    setBlockedTracks((prev) =>
      prev.includes(tId) ? prev.filter((id) => id !== tId) : [...prev, tId]
    );
  };

  return (
    <div className="bg-[#0b1329] border border-rail-border rounded-xl p-4 shadow-xl flex flex-col gap-4">
      {/* Header */}
      <div className="flex items-center justify-between gap-2 pb-3 border-b border-rail-border/80">
        <div className="flex items-center gap-2">
          <div className="p-1.5 rounded-md bg-cyan-500/20 text-cyan-400">
            <FlaskConical className="w-4 h-4" />
          </div>
          <div>
            <h3 className="text-xs font-bold font-mono tracking-wider text-white uppercase flex items-center gap-2">
              Interactive What-If Decision Simulator
              <span className="text-[10px] px-1.5 py-0.2 rounded bg-cyan-500/20 text-cyan-300 border border-cyan-500/30">
                CORE USP
              </span>
            </h3>
            <p className="text-[11px] text-slate-400">
              Modify railway operational variables in real-time to compute optimized outcomes.
            </p>
          </div>
        </div>
      </div>

      {/* Preset Buttons Matrix */}
      <div>
        <div className="text-[11px] font-mono font-bold uppercase tracking-wider text-slate-300 mb-2 flex items-center gap-1.5">
          <Sparkles className="w-3.5 h-3.5 text-sky-400" />
          ONE-CLICK DEMO SCENARIOS (CLICK TO EXECUTE)
        </div>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-2.5">
          {presets.map((preset) => {
            const isSelected = selectedPreset === preset.id;
            return (
              <button
                key={preset.id}
                onClick={() => handleSelectPreset(preset.id)}
                disabled={isLoading}
                className={`p-3 rounded-lg border text-left transition-all relative overflow-hidden flex flex-col justify-between ${
                  isSelected
                    ? 'bg-[#12284c] border-cyan-400 shadow-[0_0_15px_rgba(6,182,212,0.25)] ring-1 ring-cyan-400/50'
                    : 'bg-[#070b14] border-rail-border hover:border-slate-600 hover:bg-[#0c1426]'
                }`}
              >
                <div className="flex items-center justify-between gap-2 mb-1">
                  <span className="text-xs font-bold text-slate-100 font-mono">
                    {preset.name}
                  </span>
                  <span
                    className={`text-[9px] font-mono px-2 py-0.5 rounded uppercase font-bold border ${
                      preset.badgeColor === 'emerald'
                        ? 'bg-emerald-500/20 text-emerald-300 border-emerald-500/30'
                        : preset.badgeColor === 'rose'
                        ? 'bg-rose-500/20 text-rose-300 border-rose-500/30'
                        : preset.badgeColor === 'amber'
                        ? 'bg-amber-500/20 text-amber-300 border-amber-500/30'
                        : 'bg-purple-500/20 text-purple-300 border-purple-500/30'
                    }`}
                  >
                    {preset.tag}
                  </span>
                </div>
                <p className="text-[11px] text-slate-400 line-clamp-2 leading-relaxed">
                  {preset.description}
                </p>

                {isSelected && (
                  <div className="mt-2 text-[10px] font-mono text-cyan-300 flex items-center gap-1 font-semibold">
                    <Check className="w-3 h-3 text-cyan-400" />
                    <span>Active Scenario Loaded</span>
                  </div>
                )}
              </button>
            );
          })}
        </div>
      </div>

      {/* Advanced Custom Overrides Panel */}
      <div className="p-3.5 rounded-lg bg-[#070b14] border border-rail-border flex flex-col gap-3">
        <div className="flex items-center justify-between gap-2">
          <div className="text-[11px] font-mono font-bold uppercase tracking-wider text-slate-300 flex items-center gap-1.5">
            <Sliders className="w-3.5 h-3.5 text-cyan-400" />
            CUSTOM PARAMETER WORKBENCH
          </div>
          <span className="text-[10px] text-slate-400 font-mono">Manual Controller Override</span>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
          {/* Select Train */}
          <div>
            <label className="block text-[10px] font-mono text-slate-400 mb-1">
              TARGET TRAIN:
            </label>
            <select
              value={selectedTrainId}
              onChange={(e) => setSelectedTrainId(e.target.value)}
              className="w-full bg-[#0d1527] border border-rail-border rounded px-2.5 py-1.5 text-xs text-slate-200 font-mono focus:border-cyan-400 focus:outline-none"
            >
              {trains.map((t) => (
                <option key={t.id} value={t.id}>
                  {t.id} - {t.name} ({t.type.slice(0, 10)})
                </option>
              ))}
            </select>
          </div>

          {/* Add Delay Slider/Input */}
          <div>
            <label className="block text-[10px] font-mono text-slate-400 mb-1">
              INJECT DELAY (+{addedDelay} MIN):
            </label>
            <input
              type="range"
              min="0"
              max="45"
              step="5"
              value={addedDelay}
              onChange={(e) => setAddedDelay(parseInt(e.target.value))}
              className="w-full accent-cyan-400 cursor-pointer"
            />
            <div className="flex justify-between text-[9px] text-slate-500 font-mono mt-0.5">
              <span>0m</span>
              <span>+15m</span>
              <span>+30m</span>
              <span>+45m</span>
            </div>
          </div>

          {/* Override Priority */}
          <div>
            <label className="block text-[10px] font-mono text-slate-400 mb-1">
              OVERRIDE PRIORITY:
            </label>
            <div className="flex gap-1">
              {['HIGH', 'MEDIUM', 'LOW'].map((prio) => (
                <button
                  key={prio}
                  onClick={() => setSelectedPriority(prio)}
                  className={`flex-1 py-1 rounded text-[10px] font-mono font-bold transition-all ${
                    selectedPriority === prio
                      ? 'bg-sky-600 text-white'
                      : 'bg-[#0d1527] text-slate-400 hover:text-slate-200 border border-rail-border'
                  }`}
                >
                  {prio}
                </button>
              ))}
            </div>
          </div>
        </div>

        {/* Track Blockage Toggles */}
        <div>
          <label className="block text-[10px] font-mono text-slate-400 mb-1.5">
            TOGGLE TRACK AVAILABILITY (CLICK TO BLOCK / UNBLOCK):
          </label>
          <div className="flex flex-wrap gap-1.5">
            {Object.values(tracks).map((trk) => {
              const isBlocked = blockedTracks.includes(trk.id);
              return (
                <button
                  key={trk.id}
                  onClick={() => toggleTrackBlock(trk.id)}
                  className={`px-2 py-1 rounded text-[10px] font-mono font-semibold transition-all border ${
                    isBlocked
                      ? 'bg-rose-600/30 text-rose-300 border-rose-500 animate-pulse'
                      : 'bg-[#0d1527] text-slate-300 border-rail-border hover:border-slate-500'
                  }`}
                >
                  {isBlocked ? `⛔ ${trk.id} BLOCKED` : `✓ ${trk.id}`}
                </button>
              );
            })}
          </div>
        </div>

        {/* Big Run Custom Simulation Button */}
        <div className="pt-2">
          <button
            onClick={handleRunCustomSimulation}
            disabled={isLoading}
            className="w-full py-2.5 rounded-lg bg-gradient-to-r from-sky-600 via-cyan-600 to-emerald-600 hover:from-sky-500 hover:to-emerald-500 text-white font-bold font-mono text-xs tracking-wider shadow-lg transition-all flex items-center justify-center gap-2 uppercase disabled:opacity-50"
          >
            {isLoading ? (
              <div className="w-4 h-4 border-2 border-white border-t-transparent rounded-full animate-spin"></div>
            ) : (
              <Play className="w-4 h-4 fill-white" />
            )}
            <span>RUN CUSTOM WHAT-IF SIMULATION</span>
          </button>
        </div>
      </div>
    </div>
  );
};

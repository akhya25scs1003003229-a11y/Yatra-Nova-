import React, { useState } from 'react';
import { SimulationResponse, Train } from '../types';
import { RailwayNetwork } from '../components/RailwayNetwork';
import { LiveAlertsPanel } from '../components/LiveAlertsPanel';
import {
  Layers,
  MapPin,
  ShieldCheck,
  Zap,
  Info,
  TrainTrack,
  Filter,
} from 'lucide-react';

interface LiveNetworkPageProps {
  state: SimulationResponse;
  onSelectTrain: (train: Train) => void;
  selectedTrainId?: string | null;
  onToggleTrackBlock?: (trackId: string) => void;
}

export const LiveNetworkPage: React.FC<LiveNetworkPageProps> = ({
  state,
  onSelectTrain,
  selectedTrainId,
  onToggleTrackBlock,
}) => {
  const [filterType, setFilterType] = useState<string>('ALL');

  const filteredTrains = state.trains.filter((t) => {
    if (filterType === 'PASSENGER') return t.type.includes('PASSENGER');
    if (filterType === 'FREIGHT') return t.type.includes('FREIGHT');
    if (filterType === 'HIGH_PRIORITY') return t.priority === 'HIGH';
    if (filterType === 'DELAYED') return t.delay_minutes > 0 || t.status === 'DELAYED';
    return true;
  });

  return (
    <div className="flex flex-col gap-4 p-4 max-w-[1700px] mx-auto">
      {/* Network Overview Bar */}
      <div className="bg-[#0b1329] border border-rail-border rounded-xl p-4 flex flex-wrap items-center justify-between gap-4 shadow-lg">
        <div>
          <h2 className="text-base font-bold text-white flex items-center gap-2 font-mono">
            <TrainTrack className="w-5 h-5 text-cyan-400" />
            LIVE SECTION TOPOLOGY & REAL-TIME INTERLOCKING
          </h2>
          <p className="text-xs text-slate-400 mt-0.5">
            5 Stations • 2 Confluence Junctions • 8 Track Segments • 12 Active Trains
          </p>
        </div>

        {/* Filter Badges */}
        <div className="flex items-center gap-1.5 bg-[#070b14] p-1 rounded-lg border border-rail-border text-xs font-mono">
          <span className="text-[10px] text-slate-500 px-2 flex items-center gap-1">
            <Filter className="w-3 h-3" /> FILTER:
          </span>
          {[
            { id: 'ALL', label: 'All (12)' },
            { id: 'HIGH_PRIORITY', label: 'High Priority' },
            { id: 'PASSENGER', label: 'Passenger' },
            { id: 'FREIGHT', label: 'Freight' },
            { id: 'DELAYED', label: 'Delayed' },
          ].map((f) => (
            <button
              key={f.id}
              onClick={() => setFilterType(f.id)}
              className={`px-2.5 py-1 rounded text-[11px] font-semibold transition-all ${
                filterType === f.id
                  ? 'bg-cyan-500/20 text-cyan-300 border border-cyan-500/40'
                  : 'text-slate-400 hover:text-slate-200'
              }`}
            >
              {f.label}
            </button>
          ))}
        </div>
      </div>

      {/* Full-width Map Canvas */}
      <div className="h-[580px]">
        <RailwayNetwork
          stations={state.network.stations}
          junctions={state.network.junctions}
          tracks={state.network.tracks}
          trains={filteredTrains}
          conflicts={state.conflicts}
          selectedTrainId={selectedTrainId}
          onSelectTrain={onSelectTrain}
          onToggleTrackBlock={onToggleTrackBlock}
          isFullscreen={true}
        />
      </div>

      {/* Station Platforms and Track Inventory Details */}
      <div className="grid grid-cols-1 md:grid-cols-5 gap-3">
        {Object.values(state.network.stations).map((stn) => (
          <div
            key={stn.id}
            className="p-3.5 rounded-lg bg-[#0b1329] border border-rail-border flex flex-col gap-1.5"
          >
            <div className="flex items-center justify-between">
              <span className="text-xs font-bold text-white font-mono flex items-center gap-1.5">
                <MapPin className="w-3.5 h-3.5 text-cyan-400" />
                {stn.name}
              </span>
              <span className="text-[10px] font-mono px-1.5 py-0.2 rounded bg-slate-800 text-cyan-300 border border-slate-700">
                {stn.code}
              </span>
            </div>
            <p className="text-[11px] text-slate-400 leading-snug">
              {stn.description}
            </p>
            <div className="mt-1 pt-1.5 border-t border-slate-800 flex items-center justify-between text-[10px] font-mono text-slate-400">
              <span>Platforms: <strong className="text-white">{stn.platforms}</strong></span>
              <span className="text-emerald-400">Occupied: {stn.occupied_platforms}/{stn.platforms}</span>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};

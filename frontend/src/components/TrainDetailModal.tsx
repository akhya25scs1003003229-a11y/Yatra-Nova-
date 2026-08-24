import React from 'react';
import { Train } from '../types';
import {
  X,
  TrainFront,
  Clock,
  Gauge,
  MapPin,
  Users,
  Box,
  AlertTriangle,
  CheckCircle,
  Hourglass,
  ArrowRight,
} from 'lucide-react';

interface TrainDetailModalProps {
  train: Train | null;
  onClose: () => void;
}

export const TrainDetailModal: React.FC<TrainDetailModalProps> = ({
  train,
  onClose,
}) => {
  if (!train) return null;

  const isConflict = train.status === 'CONFLICT';
  const isHeld = train.status === 'HELD';
  const isHighPrio = train.priority === 'HIGH';

  return (
    <div className="fixed inset-0 z-50 bg-black/70 backdrop-blur-sm flex items-center justify-center p-4">
      <div className="bg-[#0b1329] border border-cyan-500/40 rounded-xl max-w-lg w-full p-5 shadow-2xl relative overflow-hidden flex flex-col gap-4">
        {/* Glow Top Line */}
        <div className="absolute top-0 left-0 right-0 h-1 bg-gradient-to-r from-sky-500 via-cyan-400 to-emerald-400"></div>

        {/* Modal Header */}
        <div className="flex items-start justify-between gap-3 pb-3 border-b border-rail-border">
          <div className="flex items-center gap-3">
            <div
              className={`w-12 h-12 rounded-lg flex items-center justify-center font-mono font-bold text-lg ${
                isConflict
                  ? 'bg-rose-500/20 text-rose-400 border border-rose-500/40'
                  : isHeld
                  ? 'bg-amber-500/20 text-amber-400 border border-amber-500/40'
                  : isHighPrio
                  ? 'bg-cyan-500/20 text-cyan-400 border border-cyan-500/40'
                  : 'bg-slate-800 text-slate-300 border border-slate-700'
              }`}
            >
              {train.id}
            </div>
            <div>
              <div className="flex items-center gap-2">
                <h3 className="text-base font-bold text-white tracking-wide">
                  {train.name}
                </h3>
                <span className="text-[10px] font-mono px-2 py-0.5 rounded bg-slate-800 text-slate-300 border border-slate-700">
                  #{train.number}
                </span>
              </div>
              <div className="flex items-center gap-2 text-xs text-slate-400 font-mono mt-0.5">
                <span className="text-cyan-400">{train.type.replace('_', ' ')}</span>
                <span>•</span>
                <span
                  className={`font-bold ${
                    isHighPrio
                      ? 'text-cyan-400'
                      : train.priority === 'MEDIUM'
                      ? 'text-sky-400'
                      : 'text-slate-400'
                  }`}
                >
                  {train.priority} PRIORITY
                </span>
              </div>
            </div>
          </div>

          <button
            onClick={onClose}
            className="p-1.5 rounded-lg bg-slate-800 hover:bg-slate-700 text-slate-400 hover:text-white transition-colors"
          >
            <X className="w-4 h-4" />
          </button>
        </div>

        {/* Live Telemetry Grid */}
        <div className="grid grid-cols-2 sm:grid-cols-4 gap-2.5">
          <div className="p-2.5 rounded bg-[#070b14] border border-rail-border">
            <div className="text-[10px] font-mono text-slate-400 flex items-center gap-1">
              <Gauge className="w-3 h-3 text-sky-400" /> SPEED
            </div>
            <div className="text-sm font-bold font-mono text-white mt-0.5">
              {Math.round(train.speed_kmh)} km/h
            </div>
            <div className="text-[9px] text-slate-500 font-mono">Max: {train.max_speed_kmh} km/h</div>
          </div>

          <div className="p-2.5 rounded bg-[#070b14] border border-rail-border">
            <div className="text-[10px] font-mono text-slate-400 flex items-center gap-1">
              <Clock className="w-3 h-3 text-amber-400" /> DELAY
            </div>
            <div
              className={`text-sm font-bold font-mono mt-0.5 ${
                train.delay_minutes > 5
                  ? 'text-rose-400'
                  : train.delay_minutes > 0
                  ? 'text-amber-400'
                  : 'text-emerald-400'
              }`}
            >
              +{train.delay_minutes} min
            </div>
            <div className="text-[9px] text-slate-500 font-mono">
              {train.delay_minutes === 0 ? 'On-Time' : 'Accumulated'}
            </div>
          </div>

          <div className="p-2.5 rounded bg-[#070b14] border border-rail-border">
            <div className="text-[10px] font-mono text-slate-400 flex items-center gap-1">
              <Users className="w-3 h-3 text-cyan-400" /> PAYLOAD
            </div>
            <div className="text-sm font-bold font-mono text-white mt-0.5">
              {train.passenger_count > 0 ? `${train.passenger_count} Pax` : `${train.tonnage} T`}
            </div>
            <div className="text-[9px] text-slate-500 font-mono">{train.length_meters}m length</div>
          </div>

          <div className="p-2.5 rounded bg-[#070b14] border border-rail-border">
            <div className="text-[10px] font-mono text-slate-400 flex items-center gap-1">
              <CheckCircle className="w-3 h-3 text-emerald-400" /> STATUS
            </div>
            <div
              className={`text-xs font-bold font-mono mt-1 px-1.5 py-0.5 rounded uppercase inline-block ${
                isConflict
                  ? 'bg-rose-500/20 text-rose-300'
                  : isHeld
                  ? 'bg-amber-500/20 text-amber-300'
                  : isHighPrio
                  ? 'bg-cyan-500/20 text-cyan-300'
                  : 'bg-slate-800 text-slate-300'
              }`}
            >
              {train.status}
            </div>
          </div>
        </div>

        {/* Route Details */}
        <div className="p-3 rounded-lg bg-[#070b14] border border-rail-border text-xs flex flex-col gap-2">
          <div className="flex items-center justify-between text-slate-400 font-mono text-[11px]">
            <span className="flex items-center gap-1 text-slate-300">
              <MapPin className="w-3.5 h-3.5 text-rose-400" />
              <strong>Origin:</strong> {train.origin}
            </span>
            <ArrowRight className="w-3.5 h-3.5 text-slate-600" />
            <span className="flex items-center gap-1 text-slate-300">
              <MapPin className="w-3.5 h-3.5 text-emerald-400" />
              <strong>Destination:</strong> {train.destination}
            </span>
          </div>

          <div className="pt-2 border-t border-slate-800">
            <div className="text-[10px] font-mono text-slate-400">CURRENT POSITION & BLOCK:</div>
            <div className="text-xs font-semibold font-mono text-cyan-300 mt-0.5">
              {train.current_position_name}
            </div>
          </div>

          {train.action_note && (
            <div className="pt-2 border-t border-slate-800">
              <div className="text-[10px] font-mono text-slate-400">CONTROLLER DISPATCH NOTE:</div>
              <div className="text-xs text-slate-300 mt-0.5 leading-relaxed">
                {train.action_note}
              </div>
            </div>
          )}
        </div>

        {/* Close Button */}
        <div className="flex justify-end">
          <button
            onClick={onClose}
            className="px-4 py-1.5 rounded-lg bg-slate-800 hover:bg-slate-700 text-white font-mono text-xs font-semibold transition-colors"
          >
            Close Telemetry
          </button>
        </div>
      </div>
    </div>
  );
};

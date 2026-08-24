import React, { useState } from 'react';
import { Train } from '../types';
import {
  TrainFront,
  Search,
  Filter,
  Clock,
  Gauge,
  MapPin,
  Users,
  Box,
  Eye,
  AlertTriangle,
  CheckCircle,
} from 'lucide-react';

interface TrainFleetPageProps {
  trains: Train[];
  onSelectTrain: (train: Train) => void;
}

export const TrainFleetPage: React.FC<TrainFleetPageProps> = ({
  trains,
  onSelectTrain,
}) => {
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedPriority, setSelectedPriority] = useState<string>('ALL');
  const [selectedStatus, setSelectedStatus] = useState<string>('ALL');

  const filteredTrains = trains.filter((t) => {
    const matchesSearch =
      t.id.toLowerCase().includes(searchQuery.toLowerCase()) ||
      t.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
      t.number.toLowerCase().includes(searchQuery.toLowerCase()) ||
      t.origin.toLowerCase().includes(searchQuery.toLowerCase()) ||
      t.destination.toLowerCase().includes(searchQuery.toLowerCase());

    const matchesPriority =
      selectedPriority === 'ALL' || t.priority === selectedPriority;
    const matchesStatus =
      selectedStatus === 'ALL' || t.status === selectedStatus;

    return matchesSearch && matchesPriority && matchesStatus;
  });

  return (
    <div className="flex flex-col gap-4 p-4 max-w-[1700px] mx-auto">
      {/* Header & Controls Bar */}
      <div className="bg-[#0b1329] border border-rail-border rounded-xl p-4 flex flex-wrap items-center justify-between gap-4 shadow-lg">
        <div>
          <h2 className="text-base font-bold text-white flex items-center gap-2 font-mono">
            <TrainFront className="w-5 h-5 text-sky-400" />
            SECTION TRAIN FLEET ROSTER & REAL-TIME TELEMETRY
          </h2>
          <p className="text-xs text-slate-400 mt-0.5">
            12 Scheduled Trains • Live Location, Speed & Priority Interlocking Data
          </p>
        </div>

        {/* Search & Filters */}
        <div className="flex flex-wrap items-center gap-2.5">
          {/* Search Box */}
          <div className="relative">
            <Search className="w-3.5 h-3.5 text-slate-400 absolute left-3 top-1/2 -translate-y-1/2" />
            <input
              type="text"
              placeholder="Search train ID, name, number..."
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              className="bg-[#070b14] border border-rail-border rounded-lg pl-9 pr-3 py-1.5 text-xs text-slate-200 font-mono focus:border-cyan-400 focus:outline-none w-64"
            />
          </div>

          {/* Priority Filter */}
          <select
            value={selectedPriority}
            onChange={(e) => setSelectedPriority(e.target.value)}
            className="bg-[#070b14] border border-rail-border rounded-lg px-3 py-1.5 text-xs text-slate-200 font-mono focus:border-cyan-400 focus:outline-none"
          >
            <option value="ALL">All Priorities</option>
            <option value="HIGH">High Priority</option>
            <option value="MEDIUM">Medium Priority</option>
            <option value="LOW">Low Priority</option>
          </select>

          {/* Status Filter */}
          <select
            value={selectedStatus}
            onChange={(e) => setSelectedStatus(e.target.value)}
            className="bg-[#070b14] border border-rail-border rounded-lg px-3 py-1.5 text-xs text-slate-200 font-mono focus:border-cyan-400 focus:outline-none"
          >
            <option value="ALL">All Statuses</option>
            <option value="NORMAL">Normal</option>
            <option value="CONFLICT">Conflict</option>
            <option value="HELD">Held</option>
            <option value="DELAYED">Delayed</option>
            <option value="HIGH_PRIORITY">High Priority</option>
          </select>
        </div>
      </div>

      {/* Fleet Table */}
      <div className="bg-[#0b1329] border border-rail-border rounded-xl shadow-xl overflow-hidden">
        <div className="overflow-x-auto">
          <table className="w-full text-left text-xs font-mono">
            <thead className="bg-[#070b14] text-slate-400 uppercase text-[10px] border-b border-rail-border">
              <tr>
                <th className="p-3">Train ID & Name</th>
                <th className="p-3">Type & Priority</th>
                <th className="p-3">Route (Origin → Dest)</th>
                <th className="p-3">Current Location / Block</th>
                <th className="p-3">Speed</th>
                <th className="p-3">Delay</th>
                <th className="p-3">Payload</th>
                <th className="p-3">Status</th>
                <th className="p-3 text-right">Inspect</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-800 text-slate-200">
              {filteredTrains.map((train) => {
                const isConflict = train.status === 'CONFLICT';
                const isHeld = train.status === 'HELD';
                const isHighPrio = train.priority === 'HIGH';

                return (
                  <tr
                    key={train.id}
                    onClick={() => onSelectTrain(train)}
                    className="hover:bg-[#0e172e] transition-colors cursor-pointer"
                  >
                    {/* ID & Name */}
                    <td className="p-3">
                      <div className="flex items-center gap-2">
                        <span
                          className={`w-7 h-7 rounded flex items-center justify-center font-bold text-xs ${
                            isConflict
                              ? 'bg-rose-500/20 text-rose-300 border border-rose-500/40'
                              : isHeld
                              ? 'bg-amber-500/20 text-amber-300 border border-amber-500/40'
                              : isHighPrio
                              ? 'bg-cyan-500/20 text-cyan-300 border border-cyan-500/40'
                              : 'bg-slate-800 text-slate-300'
                          }`}
                        >
                          {train.id}
                        </span>
                        <div>
                          <div className="font-bold text-white flex items-center gap-1.5">
                            {train.name}
                            <span className="text-[10px] text-slate-500">#{train.number}</span>
                          </div>
                        </div>
                      </div>
                    </td>

                    {/* Type & Priority */}
                    <td className="p-3">
                      <div className="text-[11px] text-slate-300">
                        {train.type.replace('_', ' ')}
                      </div>
                      <span
                        className={`text-[9px] px-1.5 py-0.2 rounded font-bold uppercase ${
                          isHighPrio
                            ? 'bg-cyan-500/20 text-cyan-300 border border-cyan-500/30'
                            : train.priority === 'MEDIUM'
                            ? 'bg-sky-500/20 text-sky-300 border border-sky-500/30'
                            : 'bg-slate-800 text-slate-400'
                        }`}
                      >
                        {train.priority}
                      </span>
                    </td>

                    {/* Route */}
                    <td className="p-3 text-slate-300">
                      <div className="flex items-center gap-1.5">
                        <span className="text-slate-400">{train.origin}</span>
                        <span className="text-slate-600">→</span>
                        <span className="text-slate-200 font-semibold">{train.destination}</span>
                      </div>
                    </td>

                    {/* Position */}
                    <td className="p-3 text-slate-300 text-[11px] max-w-xs truncate">
                      {train.current_position_name}
                    </td>

                    {/* Speed */}
                    <td className="p-3 font-semibold text-white">
                      {Math.round(train.speed_kmh)} km/h
                    </td>

                    {/* Delay */}
                    <td className="p-3">
                      <span
                        className={`font-semibold ${
                          train.delay_minutes > 5
                            ? 'text-rose-400'
                            : train.delay_minutes > 0
                            ? 'text-amber-400'
                            : 'text-emerald-400'
                        }`}
                      >
                        {train.delay_minutes > 0 ? `+${train.delay_minutes} min` : 'On-Time'}
                      </span>
                    </td>

                    {/* Payload */}
                    <td className="p-3 text-slate-400 text-[11px]">
                      {train.passenger_count > 0 ? `${train.passenger_count} Pax` : `${train.tonnage} T`}
                    </td>

                    {/* Status Badge */}
                    <td className="p-3">
                      <span
                        className={`px-2 py-0.5 rounded text-[10px] font-bold uppercase ${
                          isConflict
                            ? 'bg-rose-500/20 text-rose-300 border border-rose-500/40'
                            : isHeld
                            ? 'bg-amber-500/20 text-amber-300 border border-amber-500/40'
                            : isHighPrio
                            ? 'bg-cyan-500/20 text-cyan-300 border border-cyan-500/40'
                            : 'bg-slate-800 text-slate-300'
                        }`}
                      >
                        {train.status}
                      </span>
                    </td>

                    {/* Action Button */}
                    <td className="p-3 text-right">
                      <button
                        onClick={(e) => {
                          e.stopPropagation();
                          onSelectTrain(train);
                        }}
                        className="px-2.5 py-1 rounded bg-slate-800 hover:bg-sky-600 text-slate-300 hover:text-white transition-colors text-[11px] flex items-center gap-1 ml-auto"
                      >
                        <Eye className="w-3.5 h-3.5" />
                        <span>Inspect</span>
                      </button>
                    </td>
                  </tr>
                );
              })}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
};

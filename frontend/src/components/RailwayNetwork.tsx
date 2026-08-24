import React, { useState, useEffect } from 'react';
import { Station, Junction, TrackSegment, Train, Conflict } from '../types';
import {
  Play,
  Pause,
  RotateCcw,
  Zap,
  ShieldAlert,
  AlertTriangle,
  Info,
  Maximize2,
  Lock,
  Unlock,
} from 'lucide-react';

interface RailwayNetworkProps {
  stations: Record<string, Station>;
  junctions: Record<string, Junction>;
  tracks: Record<string, TrackSegment>;
  trains: Train[];
  conflicts: Conflict[];
  selectedTrainId?: string | null;
  onSelectTrain: (train: Train) => void;
  onToggleTrackBlock?: (trackId: string) => void;
  isFullscreen?: boolean;
}

export const RailwayNetwork: React.FC<RailwayNetworkProps> = ({
  stations,
  junctions,
  tracks,
  trains,
  conflicts,
  selectedTrainId,
  onSelectTrain,
  onToggleTrackBlock,
  isFullscreen = false,
}) => {
  const [isPlaying, setIsPlaying] = useState(true);
  const [simSpeed, setSimSpeed] = useState<number>(1);
  const [animationTick, setAnimationTick] = useState<number>(0);
  const [hoveredNode, setHoveredNode] = useState<string | null>(null);

  // Animation loop for realistic smooth train beacon pulse and slight positional translation
  useEffect(() => {
    if (!isPlaying) return;
    const interval = setInterval(() => {
      setAnimationTick((prev) => (prev + 1) % 3600);
    }, 100 / simSpeed);
    return () => clearInterval(interval);
  }, [isPlaying, simSpeed]);

  // Node position lookup helper
  const getNodePos = (nodeId: string): { x: number; y: number } => {
    if (stations[nodeId]) {
      return { x: stations[nodeId].x, y: stations[nodeId].y };
    }
    if (junctions[nodeId]) {
      return { x: junctions[nodeId].x, y: junctions[nodeId].y };
    }
    return { x: 500, y: 250 };
  };

  // Conflict lookup helper
  const isJunctionInConflict = (junctionId: string): boolean => {
    return conflicts.some((c) => c.location_id === junctionId);
  };

  const isTrainInConflict = (trainId: string): boolean => {
    return conflicts.some((c) => c.train_ids.includes(trainId));
  };

  const getPriorityBadgeColor = (prio: string) => {
    switch (prio) {
      case 'HIGH':
        return '#06b6d4'; // Cyan neon
      case 'MEDIUM':
        return '#3b82f6'; // Blue
      case 'LOW':
      default:
        return '#94a3b8'; // Slate
    }
  };

  return (
    <div className={`flex flex-col bg-[#070c18] border border-rail-border rounded-xl shadow-xl overflow-hidden relative ${isFullscreen ? 'h-full' : 'h-[520px]'}`}>
      {/* Top OCC Canvas Toolbar */}
      <div className="bg-[#0b1329] border-b border-rail-border/80 px-4 py-2 flex flex-wrap items-center justify-between gap-2 z-10">
        <div className="flex items-center gap-2">
          <div className="w-2.5 h-2.5 rounded-full bg-emerald-400 animate-pulse"></div>
          <span className="text-xs font-mono font-bold tracking-wider text-slate-200 uppercase">
            Interactive Section Topology & Live Signals
          </span>
          <span className="text-[10px] text-slate-500 font-mono hidden md:inline">
            [Click trains for telemetry • Click tracks to toggle blockage]
          </span>
        </div>

        {/* Playback & Speed Controls */}
        <div className="flex items-center gap-2">
          <div className="flex items-center bg-[#070b14] rounded-lg p-0.5 border border-rail-border">
            <button
              onClick={() => setIsPlaying(!isPlaying)}
              className={`p-1.5 rounded text-xs font-semibold flex items-center gap-1 transition-colors ${
                isPlaying ? 'bg-sky-600/80 text-white' : 'bg-slate-800 text-slate-300 hover:text-white'
              }`}
              title={isPlaying ? 'Pause Simulation' : 'Resume Simulation'}
            >
              {isPlaying ? <Pause className="w-3.5 h-3.5" /> : <Play className="w-3.5 h-3.5" />}
              <span className="text-[11px] pr-1">{isPlaying ? 'LIVE' : 'PAUSED'}</span>
            </button>

            <button
              onClick={() => setAnimationTick(0)}
              className="p-1.5 text-slate-400 hover:text-slate-200 transition-colors"
              title="Reset Animation Frame"
            >
              <RotateCcw className="w-3.5 h-3.5" />
            </button>
          </div>

          <div className="flex items-center bg-[#070b14] rounded-lg p-0.5 border border-rail-border text-xs font-mono">
            {[1, 2, 5].map((spd) => (
              <button
                key={spd}
                onClick={() => setSimSpeed(spd)}
                className={`px-2 py-1 rounded text-[10px] font-bold transition-all ${
                  simSpeed === spd
                    ? 'bg-cyan-500/20 text-cyan-300 border border-cyan-500/40 shadow-sm'
                    : 'text-slate-400 hover:text-slate-200'
                }`}
              >
                {spd}x
              </button>
            ))}
          </div>

          {/* Legend Pill */}
          <div className="hidden xl:flex items-center gap-3 text-[10px] text-slate-400 bg-[#070b14] px-2.5 py-1 rounded border border-rail-border">
            <span className="flex items-center gap-1">
              <span className="w-2 h-2 rounded-full bg-cyan-400"></span> High Priority
            </span>
            <span className="flex items-center gap-1">
              <span className="w-2 h-2 rounded-full bg-rose-500 animate-ping"></span> Conflict
            </span>
            <span className="flex items-center gap-1">
              <span className="w-2.5 h-1 bg-amber-500"></span> Blocked Track
            </span>
          </div>
        </div>
      </div>

      {/* SVG Canvas Map */}
      <div className="flex-1 relative overflow-hidden bg-[#060a14] flex items-center justify-center">
        {/* Subtle grid background */}
        <div className="absolute inset-0 opacity-20 pointer-events-none bg-[radial-gradient(#1e293b_1px,transparent_1px)] [background-size:24px_24px]"></div>

        <svg
          viewBox="0 0 1000 500"
          className="w-full h-full select-none"
          preserveAspectRatio="xMidYMid meet"
        >
          <defs>
            {/* Glow Filters */}
            <filter id="glow-cyan" x="-20%" y="-20%" width="140%" height="140%">
              <feGaussianBlur stdDeviation="3" result="blur" />
              <feMerge>
                <feMergeNode in="blur" />
                <feMergeNode in="SourceGraphic" />
              </feMerge>
            </filter>
            <filter id="glow-red" x="-30%" y="-30%" width="160%" height="160%">
              <feGaussianBlur stdDeviation="4" result="blur" />
              <feMerge>
                <feMergeNode in="blur" />
                <feMergeNode in="SourceGraphic" />
              </feMerge>
            </filter>
            {/* Pattern for Blocked Tracks */}
            <pattern id="blocked-stripes" width="12" height="12" patternUnits="userSpaceOnUse" patternTransform="rotate(45)">
              <line x1="0" y1="0" x2="0" y2="12" stroke="#ef4444" strokeWidth="4" />
              <line x1="6" y1="0" x2="6" y2="12" stroke="#1f293d" strokeWidth="4" />
            </pattern>
          </defs>

          {/* 1. Track Lines */}
          {Object.values(tracks).map((track) => {
            const p1 = getNodePos(track.source_id);
            const p2 = getNodePos(track.target_id);
            const isLoop = track.type === 'LOOP_SIDING';
            const isBlocked = track.is_blocked;

            // Curve for Siding Loops
            let pathD = `M ${p1.x} ${p1.y} L ${p2.x} ${p2.y}`;
            if (isLoop) {
              const midX = (p1.x + p2.x) / 2;
              const midY = (p1.y + p2.y) / 2 + (track.id === 'TRK_LOOP_1' ? -40 : 40);
              pathD = `M ${p1.x} ${p1.y} Q ${midX} ${midY} ${p2.x} ${p2.y}`;
            }

            return (
              <g
                key={track.id}
                className="cursor-pointer group"
                onClick={() => onToggleTrackBlock && onToggleTrackBlock(track.id)}
              >
                {/* Track Base / Background Outline */}
                <path
                  d={pathD}
                  fill="none"
                  stroke={isBlocked ? '#ef4444' : isLoop ? '#38bdf8' : '#1e293b'}
                  strokeWidth={isBlocked ? 7 : track.type === 'DOUBLE' ? 6 : 4}
                  strokeDasharray={isLoop ? '4,4' : undefined}
                  className="transition-all duration-300"
                />

                {/* Inner Track Bed Wire */}
                <path
                  d={pathD}
                  fill="none"
                  stroke={isBlocked ? 'url(#blocked-stripes)' : isLoop ? '#0284c7' : '#334155'}
                  strokeWidth={isBlocked ? 5 : track.type === 'DOUBLE' ? 3 : 2}
                  strokeDasharray={isBlocked ? '6,3' : undefined}
                />

                {/* Double Track Center Divider */}
                {track.type === 'DOUBLE' && !isBlocked && (
                  <path
                    d={pathD}
                    fill="none"
                    stroke="#070c18"
                    strokeWidth={1}
                  />
                )}

                {/* Track ID Label Badge */}
                <text
                  x={(p1.x + p2.x) / 2}
                  y={(p1.y + p2.y) / 2 + (isLoop ? (track.id === 'TRK_LOOP_1' ? -45 : 45) : -10)}
                  textAnchor="middle"
                  fill={isBlocked ? '#f87171' : isLoop ? '#38bdf8' : '#64748b'}
                  className="text-[9px] font-mono font-bold tracking-tight pointer-events-none select-none transition-colors"
                >
                  {track.id} {isBlocked ? '⛔ BLOCKED' : isLoop ? '⚡ SIDING LOOP' : ''}
                </text>
              </g>
            );
          })}

          {/* 2. Junction Nodes (Diamonds) */}
          {Object.values(junctions).map((jct) => {
            const hasConflict = isJunctionInConflict(jct.id);
            return (
              <g
                key={jct.id}
                transform={`translate(${jct.x}, ${jct.y})`}
                className="cursor-pointer group"
                onMouseEnter={() => setHoveredNode(jct.name)}
                onMouseLeave={() => setHoveredNode(null)}
              >
                {/* Conflict Radar Pulse */}
                {hasConflict && (
                  <>
                    <circle r="36" fill="none" stroke="#ef4444" strokeWidth="1.5" className="animate-ping opacity-75" />
                    <circle r="26" fill="rgba(239, 68, 68, 0.15)" stroke="#ef4444" strokeWidth="2" filter="url(#glow-red)" />
                  </>
                )}

                {/* Outer Diamond Container */}
                <polygon
                  points="0,-18 18,0 0,18 -18,0"
                  fill={hasConflict ? '#450a0a' : '#0f172a'}
                  stroke={hasConflict ? '#ef4444' : '#38bdf8'}
                  strokeWidth={hasConflict ? 2.5 : 1.8}
                  filter={hasConflict ? 'url(#glow-red)' : 'url(#glow-cyan)'}
                  className="transition-colors duration-300"
                />

                {/* Diamond Center Core */}
                <circle
                  r="5"
                  fill={hasConflict ? '#f87171' : '#06b6d4'}
                  className={hasConflict ? 'animate-pulse' : ''}
                />

                {/* Junction Code & Label */}
                <text
                  y="30"
                  textAnchor="middle"
                  fill={hasConflict ? '#fca5a5' : '#cbd5e1'}
                  className="text-[11px] font-mono font-bold tracking-wider select-none pointer-events-none"
                >
                  {jct.code}
                </text>
                <text
                  y="42"
                  textAnchor="middle"
                  fill="#64748b"
                  className="text-[8px] font-mono select-none pointer-events-none"
                >
                  {hasConflict ? '⚠ CONFLICT ZONE' : 'CLEAR'}
                </text>
              </g>
            );
          })}

          {/* 3. Station Nodes (Platform Hubs) */}
          {Object.values(stations).map((stn) => (
            <g
              key={stn.id}
              transform={`translate(${stn.x}, ${stn.y})`}
              className="cursor-pointer group"
              onMouseEnter={() => setHoveredNode(stn.name)}
              onMouseLeave={() => setHoveredNode(null)}
            >
              {/* Station Glow Background */}
              <circle r="24" fill="#0f172a" stroke="#1e293b" strokeWidth="1.5" />
              <circle r="14" fill="#1e293b" stroke="#0284c7" strokeWidth="2" filter="url(#glow-cyan)" />

              {/* Station Core Marker */}
              <rect x="-6" y="-6" width="12" height="12" rx="2" fill="#38bdf8" />

              {/* Station Code & Name Labels */}
              <text
                y="-30"
                textAnchor="middle"
                fill="#f8fafc"
                className="text-[12px] font-bold tracking-wide select-none pointer-events-none"
              >
                {stn.name}
              </text>
              <text
                y="-18"
                textAnchor="middle"
                fill="#38bdf8"
                className="text-[9px] font-mono font-bold tracking-widest select-none pointer-events-none"
              >
                [{stn.code}] • {stn.platforms} Platforms
              </text>
            </g>
          ))}

          {/* 4. Active Trains (Beacons & Vehicles) */}
          {trains.map((train) => {
            const isSelected = selectedTrainId === train.id;
            const hasConflict = isTrainInConflict(train.id);
            const isHeld = train.status === 'HELD';
            const isHighPrio = train.priority === 'HIGH';

            // Micro positional offset based on animation tick for movement visual feeling
            const wobbleX = Math.sin(animationTick * 0.05 + parseInt(train.id.replace(/\D/g, '') || '1')) * 1.5;
            const wobbleY = Math.cos(animationTick * 0.05 + parseInt(train.id.replace(/\D/g, '') || '1')) * 1.5;
            const trainX = train.x + (isPlaying ? wobbleX : 0);
            const trainY = train.y + (isPlaying ? wobbleY : 0);

            const badgeColor = hasConflict
              ? '#ef4444'
              : isHeld
              ? '#f59e0b'
              : getPriorityBadgeColor(train.priority);

            return (
              <g
                key={train.id}
                transform={`translate(${trainX}, ${trainY})`}
                className="cursor-pointer group"
                onClick={() => onSelectTrain(train)}
              >
                {/* Conflict / Priority Radar Aura */}
                {hasConflict && (
                  <circle
                    r="20"
                    fill="none"
                    stroke="#ef4444"
                    strokeWidth="1.5"
                    className="animate-ping opacity-80"
                  />
                )}
                {isSelected && (
                  <circle
                    r="22"
                    fill="none"
                    stroke="#38bdf8"
                    strokeWidth="2"
                    strokeDasharray="4,2"
                    className="animate-spin"
                  />
                )}

                {/* Train Carriage Capsule */}
                <rect
                  x="-16"
                  y="-10"
                  width="32"
                  height="20"
                  rx="5"
                  fill={isSelected ? '#0369a1' : hasConflict ? '#7f1d1d' : isHeld ? '#451a03' : '#0f172a'}
                  stroke={badgeColor}
                  strokeWidth={isSelected ? 2.5 : 1.8}
                  filter={isHighPrio ? 'url(#glow-cyan)' : undefined}
                  className="transition-all duration-200 hover:scale-110"
                />

                {/* Train Front Headlight Dot */}
                <circle cx="10" cy="0" r="2.5" fill={hasConflict ? '#fca5a5' : isHeld ? '#fde047' : '#38bdf8'} />

                {/* Train ID Tag */}
                <text
                  x="0"
                  y="3.5"
                  textAnchor="middle"
                  fill="#ffffff"
                  className="text-[9px] font-mono font-bold tracking-tight select-none pointer-events-none"
                >
                  {train.id}
                </text>

                {/* Train Speed / Delay Tag Pill */}
                <g transform="translate(0, -15)">
                  <rect
                    x="-20"
                    y="-8"
                    width="40"
                    height="12"
                    rx="3"
                    fill="#070b14"
                    stroke={hasConflict ? '#ef4444' : isHeld ? '#f59e0b' : '#334155'}
                    strokeWidth="0.8"
                  />
                  <text
                    x="0"
                    y="1"
                    textAnchor="middle"
                    fill={hasConflict ? '#f87171' : isHeld ? '#fde047' : '#94a3b8'}
                    className="text-[7.5px] font-mono font-semibold select-none pointer-events-none"
                  >
                    {isHeld ? 'HELD (90s)' : `${Math.round(train.speed_kmh)} km/h`}
                  </text>
                </g>

                {/* Train Full Name Tag (on hover or when selected) */}
                {(isSelected || hoveredNode === train.id) && (
                  <g transform="translate(0, 24)">
                    <rect
                      x="-50"
                      y="-7"
                      width="100"
                      height="15"
                      rx="3"
                      fill="#070b14"
                      stroke="#0284c7"
                      strokeWidth="1"
                    />
                    <text
                      x="0"
                      y="4"
                      textAnchor="middle"
                      fill="#38bdf8"
                      className="text-[8px] font-mono font-semibold"
                    >
                      {train.name.slice(0, 18)}
                    </text>
                  </g>
                )}
              </g>
            );
          })}
        </svg>

        {/* Floating Quick Action Overlay */}
        <div className="absolute bottom-3 left-3 bg-[#0b1329]/90 backdrop-blur-md border border-rail-border p-2 rounded-lg text-xs font-mono text-slate-300 flex items-center gap-3 shadow-lg">
          <div className="flex items-center gap-1.5">
            <Info className="w-3.5 h-3.5 text-sky-400" />
            <span>Active Trains: <strong className="text-white">{trains.length}</strong></span>
          </div>
          <span className="text-slate-600">•</span>
          <div>
            <span>Section Block: <strong className={Object.values(tracks).some(t => t.is_blocked) ? 'text-rose-400' : 'text-emerald-400'}>
              {Object.values(tracks).some(t => t.is_blocked) ? 'ACTIVE RESTRICTION' : 'ALL CLEAR'}
            </strong></span>
          </div>
        </div>
      </div>
    </div>
  );
};

export type TrainType =
  | 'PASSENGER_SUPERFAST'
  | 'PASSENGER_EXPRESS'
  | 'PASSENGER_COMMUTER'
  | 'FREIGHT_CONTAINER'
  | 'FREIGHT_BULK'
  | 'FREIGHT_HAZMAT'
  | 'PARCEL_EXPRESS';

export type PriorityLevel = 'HIGH' | 'MEDIUM' | 'LOW';

export type TrainStatus =
  | 'NORMAL'
  | 'DELAYED'
  | 'HIGH_PRIORITY'
  | 'CONFLICT'
  | 'HELD'
  | 'REROUTED'
  | 'APPROACHING';

export interface Station {
  id: string;
  name: string;
  code: string;
  x: number;
  y: number;
  platforms: number;
  occupied_platforms: number;
  description: string;
}

export interface Junction {
  id: string;
  name: string;
  code: string;
  x: number;
  y: number;
  connecting_tracks: string[];
  capacity: number;
  current_occupant?: string | null;
  status: 'CLEAR' | 'CONGESTED' | 'CONFLICT' | 'LOCKED';
}

export interface TrackSegment {
  id: string;
  name: string;
  source_id: string;
  target_id: string;
  length_km: number;
  max_speed_kmh: number;
  type: 'DOUBLE' | 'SINGLE' | 'LOOP_SIDING' | 'BYPASS';
  is_blocked: boolean;
  block_reason?: string | null;
  occupants: string[];
  gradient: number;
  electrified: boolean;
}

export interface Train {
  id: string;
  number: string;
  name: string;
  type: TrainType;
  priority: PriorityLevel;
  origin: string;
  destination: string;
  route_nodes: string[];
  current_node_index: number;
  current_position_name: string;
  current_track_id?: string | null;
  x: number;
  y: number;
  speed_kmh: number;
  max_speed_kmh: number;
  delay_minutes: number;
  status: TrainStatus;
  length_meters: number;
  passenger_count: number;
  tonnage: number;
  target_arrival_time_min: number;
  estimated_arrival_time_min: number;
  dwell_time_remaining_sec: number;
  hold_duration_sec: number;
  action_note?: string | null;
}

export interface Conflict {
  id: string;
  location_id: string;
  location_name: string;
  location_type: 'JUNCTION' | 'SINGLE_TRACK' | 'STATION_PLATFORM' | 'HEADWAY';
  train_ids: string[];
  train_names: string[];
  severity: 'CRITICAL' | 'HIGH' | 'WARNING' | 'ADVISORY';
  time_to_conflict_sec: number;
  description: string;
  recommended_action_summary: string;
  created_at_sec?: number;
}

export interface StrategyAction {
  type: string;
  train_id?: string;
  train_ids?: string[];
  location?: string;
  duration_sec?: number;
  speed_kmh?: number;
  new_track?: string;
  instruction?: string;
}

export interface Strategy {
  id: string;
  name: string;
  title: string;
  description: string;
  actions: StrategyAction[];
  delay_cost: number;
  waiting_cost: number;
  conflict_penalty: number;
  throughput_benefit: number;
  total_score: number;
  is_feasible: boolean;
  is_best: boolean;
  rejection_reason?: string | null;
  kpi_impact: Record<string, any>;
}

export interface KPIOverview {
  total_trains: number;
  avg_delay_minutes: number;
  active_conflicts: number;
  throughput_trains_per_hour: number;
  track_utilization_pct: number;
  avg_waiting_time_minutes: number;
  on_time_index_pct: number;
  total_delay_minutes: number;
  safety_index_pct: number;
}

export interface BeforeAfterKPIs {
  before: KPIOverview;
  after: KPIOverview;
  delta_delay_minutes: number;
  delta_delay_pct: number;
  delta_conflicts: number;
  delta_throughput: number;
  delta_throughput_pct: number;
  delta_waiting_time: number;
  energy_saved_kwh: number;
}

export interface ExplainabilityDetail {
  recommended_action: string;
  primary_reason: string;
  key_factors: string[];
  trade_off_analysis: string;
  rejected_alternatives: Array<{ strategy_name: string; rejection_reason: string }>;
  safety_compliance: string[];
  controller_advisory: string;
}

export interface WhatIfRequest {
  scenario_preset?: 'PRIORITIZE_T01' | 'BLOCK_TRACK_2' | 'DELAY_T03' | 'RUSH_HOUR_STRESS' | 'CUSTOM' | null;
  prioritized_train_id?: string | null;
  blocked_track_ids: string[];
  train_delay_adjustments: Record<string, number>;
  train_priority_adjustments: Record<string, string>;
  speed_restrictions_kmh: Record<string, number>;
}

export interface SimulationResponse {
  scenario_name: string;
  scenario_description: string;
  network: {
    stations: Record<string, Station>;
    junctions: Record<string, Junction>;
    tracks: Record<string, TrackSegment>;
  };
  trains: Train[];
  conflicts: Conflict[];
  strategies: Strategy[];
  best_strategy: Strategy;
  before_after: BeforeAfterKPIs;
  explanation: ExplainabilityDetail;
  timestamp: string;
  lookahead_minutes: number;
}

export interface ScenarioPreset {
  id: string;
  name: string;
  tag: string;
  badgeColor: string;
  description: string;
  preset: string;
  icon: string;
}

from typing import List, Optional, Dict, Any, Literal
from pydantic import BaseModel, Field


class Station(BaseModel):
    id: str
    name: str
    code: str
    x: float
    y: float
    platforms: int = 2
    occupied_platforms: int = 0
    description: str = ""


class Junction(BaseModel):
    id: str
    name: str
    code: str
    x: float
    y: float
    connecting_tracks: List[str]
    capacity: int = 1
    current_occupant: Optional[str] = None
    status: Literal["CLEAR", "CONGESTED", "CONFLICT", "LOCKED"] = "CLEAR"


class TrackSegment(BaseModel):
    id: str
    name: str
    source_id: str
    target_id: str
    length_km: float
    max_speed_kmh: float = 120.0
    type: Literal["DOUBLE", "SINGLE", "LOOP_SIDING", "BYPASS"] = "DOUBLE"
    is_blocked: bool = False
    block_reason: Optional[str] = None
    occupants: List[str] = Field(default_factory=list)
    gradient: float = 0.0
    electrified: bool = True


class Train(BaseModel):
    id: str
    number: str
    name: str
    type: Literal["PASSENGER_SUPERFAST", "PASSENGER_EXPRESS", "PASSENGER_COMMUTER", "FREIGHT_CONTAINER", "FREIGHT_BULK", "FREIGHT_HAZMAT", "PARCEL_EXPRESS"]
    priority: Literal["HIGH", "MEDIUM", "LOW"]
    origin: str
    destination: str
    route_nodes: List[str]  # e.g., ["STN_A", "TRK_1", "JCT_1", "TRK_2", "STN_C", "JCT_2", "TRK_6", "STN_E"]
    current_node_index: int = 0
    current_position_name: str
    current_track_id: Optional[str] = None
    x: float
    y: float
    speed_kmh: float
    max_speed_kmh: float = 110.0
    delay_minutes: float = 0.0
    status: Literal["NORMAL", "DELAYED", "HIGH_PRIORITY", "CONFLICT", "HELD", "REROUTED", "APPROACHING"] = "NORMAL"
    length_meters: float = 400.0
    passenger_count: int = 0
    tonnage: float = 0.0
    target_arrival_time_min: float = 30.0
    estimated_arrival_time_min: float = 30.0
    dwell_time_remaining_sec: float = 0.0
    hold_duration_sec: float = 0.0
    action_note: Optional[str] = None


class Conflict(BaseModel):
    id: str
    location_id: str
    location_name: str
    location_type: Literal["JUNCTION", "SINGLE_TRACK", "STATION_PLATFORM", "HEADWAY"]
    train_ids: List[str]
    train_names: List[str]
    severity: Literal["CRITICAL", "HIGH", "WARNING", "ADVISORY"]
    time_to_conflict_sec: float
    description: str
    recommended_action_summary: str
    created_at_sec: float = 0.0


class Strategy(BaseModel):
    id: str
    name: str
    title: str
    description: str
    actions: List[Dict[str, Any]]
    delay_cost: float
    waiting_cost: float
    conflict_penalty: float
    throughput_benefit: float
    total_score: float
    is_feasible: bool = True
    is_best: bool = False
    rejection_reason: Optional[str] = None
    kpi_impact: Dict[str, Any]


class KPIOverview(BaseModel):
    total_trains: int
    avg_delay_minutes: float
    active_conflicts: int
    throughput_trains_per_hour: float
    track_utilization_pct: float
    avg_waiting_time_minutes: float
    on_time_index_pct: float
    total_delay_minutes: float
    safety_index_pct: float


class BeforeAfterKPIs(BaseModel):
    before: KPIOverview
    after: KPIOverview
    delta_delay_minutes: float
    delta_delay_pct: float
    delta_conflicts: int
    delta_throughput: float
    delta_throughput_pct: float
    delta_waiting_time: float
    energy_saved_kwh: float


class ExplainabilityDetail(BaseModel):
    recommended_action: str
    primary_reason: str
    key_factors: List[str]
    trade_off_analysis: str
    rejected_alternatives: List[Dict[str, str]]
    safety_compliance: List[str]
    controller_advisory: str


class WhatIfRequest(BaseModel):
    scenario_preset: Optional[Literal["PRIORITIZE_T01", "BLOCK_TRACK_2", "DELAY_T03", "RUSH_HOUR_STRESS", "CUSTOM"]] = None
    prioritized_train_id: Optional[str] = None
    blocked_track_ids: List[str] = Field(default_factory=list)
    train_delay_adjustments: Dict[str, float] = Field(default_factory=dict)
    train_priority_adjustments: Dict[str, str] = Field(default_factory=dict)
    speed_restrictions_kmh: Dict[str, float] = Field(default_factory=dict)


class SimulationResponse(BaseModel):
    scenario_name: str
    scenario_description: str
    network: Dict[str, Any]
    trains: List[Train]
    conflicts: List[Conflict]
    strategies: List[Strategy]
    best_strategy: Strategy
    before_after: BeforeAfterKPIs
    explanation: ExplainabilityDetail
    timestamp: str
    lookahead_minutes: int = 60


# --- Granular Response Models for REST API ---

class ContributingFactor(BaseModel):
    factor_name: str
    impact_pct: float
    description: str


class TrainPredictionDetail(BaseModel):
    train_id: str
    train_name: str
    current_delay_min: float
    predicted_delay_min: float
    confidence_score_pct: float
    risk_level: Literal["LOW", "MEDIUM", "HIGH", "CRITICAL"]
    factors: List[ContributingFactor]
    downstream_affected_trains: List[str]
    explainable_summary: str


class NetworkTopologyResponse(BaseModel):
    stations: Dict[str, Station]
    junctions: Dict[str, Junction]
    tracks: Dict[str, TrackSegment]
    total_route_km: float
    active_corridor_name: str


class AlertSummary(BaseModel):
    total_alerts: int
    critical_count: int
    high_count: int
    warning_count: int
    advisory_count: int
    alerts: List[Conflict]


class RecommendationsResponse(BaseModel):
    best_strategy: Strategy
    all_strategies: List[Strategy]
    explanation: ExplainabilityDetail
    before_after: BeforeAfterKPIs

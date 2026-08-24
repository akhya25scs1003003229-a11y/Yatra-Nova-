from fastapi import APIRouter, HTTPException, Query
from typing import Dict, Any, List, Optional
from app.models.schema import (
    WhatIfRequest,
    SimulationResponse,
    Train,
    NetworkTopologyResponse,
    AlertSummary,
    RecommendationsResponse,
    TrainPredictionDetail,
)
from app.simulation.engine import SimulationEngine
from app.prediction.delay_predictor import DelayRipplePredictor

router = APIRouter()
engine = SimulationEngine()
predictor = DelayRipplePredictor()


@router.get("/health", response_model=Dict[str, str])
def get_health():
    """System health check & hackathon identity."""
    return {
        "status": "healthy",
        "system": "Yatra Nova AI Traffic Optimization Engine",
        "team": "Vision Coders - IILM University",
        "hackathon_statement": "SIH25022",
    }


@router.get("/state", response_model=SimulationResponse)
def get_current_state():
    """Retrieve full baseline network state, trains, conflicts, and initial recommendation."""
    try:
        return engine.get_initial_state()
    except Exception as e:
        raise HTTPException(status_code=500, detail=f"Simulation error: {str(e)}")


@router.get("/trains", response_model=List[Train])
def list_trains(
    priority: Optional[str] = Query(None, description="Filter by HIGH, MEDIUM, LOW"),
    status: Optional[str] = Query(None, description="Filter by train status"),
):
    """Retrieve list of active trains in the section with optional filtering."""
    try:
        state = engine.get_initial_state()
        trains = state.trains
        if priority:
            trains = [t for t in trains if t.priority == priority.upper()]
        if status:
            trains = [t for t in trains if t.status.upper() == status.upper()]
        return trains
    except Exception as e:
        raise HTTPException(status_code=500, detail=f"Error listing trains: {str(e)}")


@router.get("/trains/{train_id}", response_model=Dict[str, Any])
def get_train_details(train_id: str):
    """Retrieve single train telemetry along with AI delay prediction and cascading ripple projection."""
    try:
        state = engine.get_initial_state()
        train = next((t for t in state.trains if t.id == train_id.upper()), None)
        if not train:
            raise HTTPException(status_code=404, detail=f"Train {train_id} not found in active section.")
        
        prediction = predictor.predict_train_delay(
            train=train,
            all_trains=state.trains,
            tracks=engine.tracks,
            conflicts=state.conflicts,
        )
        return {
            "train": train,
            "prediction": prediction,
        }
    except HTTPException:
        raise
    except Exception as e:
        raise HTTPException(status_code=500, detail=f"Error retrieving train details: {str(e)}")


@router.get("/network", response_model=NetworkTopologyResponse)
def get_network_topology():
    """Retrieve the digital railway network topology (stations, junctions, track segments)."""
    try:
        total_km = sum(t.length_km for t in engine.tracks.values())
        return NetworkTopologyResponse(
            stations=engine.stations,
            junctions=engine.junctions,
            tracks=engine.tracks,
            total_route_km=round(total_km, 1),
            active_corridor_name="Delhi-Agra Trunk Corridor (Section 4B — NCR)",
        )
    except Exception as e:
        raise HTTPException(status_code=500, detail=f"Network topology error: {str(e)}")


@router.get("/alerts", response_model=AlertSummary)
def get_live_alerts():
    """Retrieve active space-time conflict alerts categorized by severity."""
    try:
        state = engine.get_initial_state()
        conflicts = state.conflicts
        critical = sum(1 for c in conflicts if c.severity == "CRITICAL")
        high = sum(1 for c in conflicts if c.severity == "HIGH")
        warning = sum(1 for c in conflicts if c.severity == "WARNING")
        advisory = sum(1 for c in conflicts if c.severity == "ADVISORY")

        return AlertSummary(
            total_alerts=len(conflicts),
            critical_count=critical,
            high_count=high,
            warning_count=warning,
            advisory_count=advisory,
            alerts=conflicts,
        )
    except Exception as e:
        raise HTTPException(status_code=500, detail=f"Alerts retrieval error: {str(e)}")


@router.get("/recommendations", response_model=RecommendationsResponse)
def get_current_recommendations():
    """Retrieve the current Pareto-optimal dispatch strategies and explainability rationale."""
    try:
        state = engine.get_initial_state()
        return RecommendationsResponse(
            best_strategy=state.best_strategy,
            all_strategies=state.strategies,
            explanation=state.explanation,
            before_after=state.before_after,
        )
    except Exception as e:
        raise HTTPException(status_code=500, detail=f"Recommendations error: {str(e)}")


@router.post("/simulate", response_model=SimulationResponse)
def run_what_if_simulation(request: WhatIfRequest):
    """Execute dynamic What-If simulation with custom parameter overrides."""
    try:
        return engine.run_simulation(request)
    except Exception as e:
        raise HTTPException(status_code=500, detail=f"What-If error: {str(e)}")


@router.post("/optimize", response_model=SimulationResponse)
def optimize_traffic_dispatch(request: WhatIfRequest):
    """Execute traffic optimization across candidate dispatch plans (Alias for /simulate)."""
    try:
        return engine.run_simulation(request)
    except Exception as e:
        raise HTTPException(status_code=500, detail=f"Optimization error: {str(e)}")


@router.get("/scenarios", response_model=List[Dict[str, Any]])
def list_scenarios():
    """Return pre-configured hackathon showcase scenarios."""
    return [
        {
            "id": "PRIORITIZE_T01",
            "name": "Scenario 1: Prioritize Train T01",
            "tag": "Junction Conflict",
            "badgeColor": "emerald",
            "description": "Vande Bharat T01 (High-Priority Passenger) & Heavy Container Freight T02 converge at Junction J1 diamond crossing in 90 seconds.",
            "preset": "PRIORITIZE_T01",
            "icon": "TrainTrack",
        },
        {
            "id": "BLOCK_TRACK_2",
            "name": "Scenario 2: Emergency Track Blockage",
            "tag": "Critical Bottleneck",
            "badgeColor": "rose",
            "description": "Single-track bottleneck Track 2 (J1 ↔ MYJN) blocked due to simulated track fracture/urgent maintenance.",
            "preset": "BLOCK_TRACK_2",
            "icon": "AlertOctagon",
        },
        {
            "id": "DELAY_T03",
            "name": "Scenario 3: Unexpected Delay (+10 min)",
            "tag": "Cascading Ripple",
            "badgeColor": "amber",
            "description": "Rajdhani T03 arrives from outer section with +10 min delay, creating potential cascading gridlock at J2.",
            "preset": "DELAY_T03",
            "icon": "Clock",
        },
        {
            "id": "RUSH_HOUR_STRESS",
            "name": "Scenario 4: Peak Rush Hour Stress Test",
            "tag": "Section Saturation",
            "badgeColor": "purple",
            "description": "High-density multi-train convergence across both junctions testing automatic automated headway regulation.",
            "preset": "RUSH_HOUR_STRESS",
            "icon": "Zap",
        },
    ]


@router.get("/analytics", response_model=Dict[str, Any])
def get_analytics_data():
    """Provides time-series delay trends, track utilization, and throughput comparison."""
    return {
        "delay_trajectory_60min": [
            {"time": "00m", "without_ai": 14.3, "with_yatra_nova": 14.3},
            {"time": "10m", "without_ai": 19.5, "with_yatra_nova": 11.0},
            {"time": "20m", "without_ai": 28.0, "with_yatra_nova": 8.4},
            {"time": "30m", "without_ai": 35.2, "with_yatra_nova": 6.2},
            {"time": "40m", "without_ai": 42.0, "with_yatra_nova": 4.8},
            {"time": "50m", "without_ai": 46.5, "with_yatra_nova": 4.2},
            {"time": "60m", "without_ai": 51.0, "with_yatra_nova": 4.1},
        ],
        "track_utilization_distribution": [
            {"track": "Track 1 (NDLS-J1)", "utilization_pct": 72.0, "type": "Double Line"},
            {"track": "Track 2 (J1-MYJN)", "utilization_pct": 91.5, "type": "Single Bottleneck"},
            {"track": "Track 3 (YMFT-J1)", "utilization_pct": 58.0, "type": "Single Line"},
            {"track": "Track 4 (MYJN-J2)", "utilization_pct": 68.4, "type": "Double Line"},
            {"track": "Track 5 (J2-PGWT)", "utilization_pct": 79.0, "type": "Single Line"},
            {"track": "Track 6 (J2-NOLG)", "utilization_pct": 64.0, "type": "Double Line"},
            {"track": "Loop 1 (J1 Siding)", "utilization_pct": 42.0, "type": "Passing Loop"},
            {"track": "Loop 2 (J2 Siding)", "utilization_pct": 35.0, "type": "Freight Siding"},
        ],
        "train_type_breakdown": [
            {"type": "Superfast / Vande Bharat", "count": 3, "avg_delay": 2.6},
            {"type": "Express Passenger", "count": 4, "avg_delay": 3.8},
            {"type": "Suburban MEMU Local", "count": 1, "avg_delay": 5.0},
            {"type": "Heavy Freight & Bulk", "count": 3, "avg_delay": 1.2},
            {"type": "Parcel Express", "count": 1, "avg_delay": 0.0},
        ],
        "kpi_benchmarks": {
            "section_name": "Delhi-Agra Trunk Corridor (Section 4B)",
            "total_route_km": 72.9,
            "signaling_system": "Automatic Block Signaling (ABS) with ETCS L2 Emulation",
            "daily_trains_handled": 142,
            "punctuality_target_pct": 95.0,
            "estimated_annual_diesel_saved_kl": 340.0,
        }
    }

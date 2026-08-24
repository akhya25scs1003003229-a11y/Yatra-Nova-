from typing import Dict, Any, List, Optional
from datetime import datetime
from app.models.schema import (
    Station,
    Junction,
    TrackSegment,
    Train,
    Conflict,
    Strategy,
    WhatIfRequest,
    SimulationResponse,
)
from app.simulation.network import get_default_network, get_default_trains
from app.conflict.detector import ConflictDetector
from app.optimization.optimizer import RailwayOptimizer
from app.optimization.explainability import ExplainabilityEngine


class SimulationEngine:
    def __init__(self):
        self.stations, self.junctions, self.tracks = get_default_network()
        self.base_trains = get_default_trains()
        self.detector = ConflictDetector(self.junctions, self.tracks, self.stations)
        self.optimizer = RailwayOptimizer(self.junctions, self.tracks, self.stations)
        self.explainer = ExplainabilityEngine()

    def get_initial_state(self) -> SimulationResponse:
        """Returns baseline current operational state with detected initial conflicts"""
        req = WhatIfRequest()
        return self.run_simulation(req)

    def run_simulation(self, request: WhatIfRequest) -> SimulationResponse:
        # Clone fresh network elements
        stations, junctions, tracks = get_default_network()
        trains = [t.model_copy(deep=True) for t in get_default_trains()]

        # Apply What-If modifications
        scenario_name = "Current Baseline Operations"
        scenario_desc = "Live active section traffic with standard Indian Railways timetable."

        blocked_tracks = list(request.blocked_track_ids)

        if request.scenario_preset == "PRIORITIZE_T01":
            scenario_name = "What-If Scenario 1: Prioritize Vande Bharat T01"
            scenario_desc = "High-priority passenger train T01 and Freight container rake T02 converge at Junction J1 diamond crossing."
            request.prioritized_train_id = "T01"

        elif request.scenario_preset == "BLOCK_TRACK_2":
            scenario_name = "What-If Scenario 2: Emergency Blockage on Track 2"
            scenario_desc = "Single-track bottleneck TRK_2 (J1 ↔ MYJN) blocked due to simulated track maintenance/rail fracture."
            if "TRK_2" not in blocked_tracks:
                blocked_tracks.append("TRK_2")

        elif request.scenario_preset == "DELAY_T03":
            scenario_name = "What-If Scenario 3: Unexpected Delay on Rajdhani T03 (+10 min)"
            scenario_desc = "Inbound Rajdhani Express T03 arrives with +10 min delay, threatening to disrupt commuter services at J2."
            request.train_delay_adjustments["T03"] = 10.0

        elif request.scenario_preset == "RUSH_HOUR_STRESS":
            scenario_name = "What-If Scenario 4: Peak Rush Hour Confluence"
            scenario_desc = "Simultaneous converging traffic from 5 feeder lines pushing section capacity to 95%."

        # Apply track blockages
        for b_id in blocked_tracks:
            if b_id in tracks:
                tracks[b_id].is_blocked = True
                tracks[b_id].block_reason = "Emergency Track Blockage / Engineering Work"

        # Apply priority adjustments
        for t_id, prio in request.train_priority_adjustments.items():
            for t in trains:
                if t.id == t_id:
                    t.priority = prio
                    if prio == "HIGH":
                        t.status = "HIGH_PRIORITY"

        # Apply delay adjustments
        for t_id, extra_delay in request.train_delay_adjustments.items():
            for t in trains:
                if t.id == t_id:
                    t.delay_minutes += extra_delay
                    t.estimated_arrival_time_min += extra_delay
                    if t.delay_minutes > 5.0 and t.status != "HIGH_PRIORITY":
                        t.status = "DELAYED"

        # Detect Conflicts on this modified state
        detector = ConflictDetector(junctions, tracks, stations)
        conflicts = detector.detect_conflicts(trains, blocked_tracks)

        # Update train conflict statuses
        conflict_train_ids = set()
        for c in conflicts:
            for tid in c.train_ids:
                conflict_train_ids.add(tid)

        for t in trains:
            if t.id in conflict_train_ids and t.status not in ["HELD"]:
                t.status = "CONFLICT"

        # Optimize & Generate Strategies
        optimizer = RailwayOptimizer(junctions, tracks, stations)
        strategies, best_strategy, before_after, optimized_trains = optimizer.generate_and_optimize_strategies(
            trains, conflicts, request, blocked_tracks
        )

        # Generate Explainable Rationale
        explanation = self.explainer.generate_explanation(
            best_strategy, before_after, request, strategies
        )

        # Format network response
        network_dict = {
            "stations": {k: v.model_dump() for k, v in stations.items()},
            "junctions": {k: v.model_dump() for k, v in junctions.items()},
            "tracks": {k: v.model_dump() for k, v in tracks.items()},
        }

        return SimulationResponse(
            scenario_name=scenario_name,
            scenario_description=scenario_desc,
            network=network_dict,
            trains=trains,  # Return active/evaluated train states
            conflicts=conflicts,
            strategies=strategies,
            best_strategy=best_strategy,
            before_after=before_after,
            explanation=explanation,
            timestamp=datetime.now().strftime("%Y-%m-%d %H:%M:%S"),
            lookahead_minutes=60,
        )

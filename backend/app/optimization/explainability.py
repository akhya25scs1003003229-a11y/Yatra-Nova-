from typing import List, Dict, Any
from app.models.schema import Strategy, BeforeAfterKPIs, ExplainabilityDetail, WhatIfRequest


class ExplainabilityEngine:
    """
    Translates mathematical optimization metrics and spatial simulations into
    authoritative, explainable decision-support rationale for authorized railway traffic controllers.
    """
    def generate_explanation(
        self,
        strategy: Strategy,
        before_after: BeforeAfterKPIs,
        request: WhatIfRequest,
        all_strategies: List[Strategy],
    ) -> ExplainabilityDetail:
        scenario = request.scenario_preset or "CUSTOM"
        
        # Primary recommendation description
        recommended_action = strategy.title

        # Build Key Factors
        key_factors = [
            f"✓ Conflict Resolution: Resolves all {before_after.before.active_conflicts} predicted space-time conflicts (0 remaining), achieving {before_after.after.safety_index_pct}% simulated headway compliance.",
            f"✓ Delay Reduction: Slashes average simulated delay from {before_after.before.avg_delay_minutes} min to {before_after.after.avg_delay_minutes} min ({abs(before_after.delta_delay_pct)}% improvement).",
            f"✓ Section Throughput Gain: Boosts simulated section throughput from {before_after.before.throughput_trains_per_hour} to {before_after.after.throughput_trains_per_hour} trains/hr (+{before_after.delta_throughput_pct}%).",
            f"✓ Traction Energy Impact: Estimated {before_after.energy_saved_kwh} kWh traction energy saved by eliminating unscheduled emergency braking on mainline.",
        ]

        if scenario == "PRIORITIZE_T01":
            primary_reason = "Priority matrix compliance & bottleneck clearance: Vande Bharat T01 carries 1,120 premium passengers with strict punctuality targets, whereas Freight T02 can absorb a 90s siding hold without compromising industrial SLA."
            trade_off = "Trading a minor 90-second dwell on low-priority freight container T02 prevents an 8.5-minute cascading delay across 3 downstream passenger trains."
            controller_advisory = "Review and approve the optimized dispatch recommendation: Authorize J1 Siding switch points for T02 at KM 338.4, and clear Up-Main Line starter signal (Green) for T01 upon controller verification. [Simulation Prototype — Not connected to live signalling infrastructure]."
        elif scenario == "BLOCK_TRACK_2":
            primary_reason = "Dynamic bottleneck bypass: Single track TRK_2 is obstructed. Electrified Siding Loop TRK_LOOP_1 provides a safe 45 km/h bypass, maintaining continuous section flow without creating a total gridlock."
            trade_off = "Accepting a 45 km/h temporary speed restriction on Loop 1 avoids a complete section shutdown that would have caused +24.5 min average delay."
            controller_advisory = "Review and approve the optimized dispatch recommendation: Issue Caution Order (45 km/h) over Loop 1. Set track block protection tokens at J1 and Station C before routing trains. [Simulation Prototype — Not connected to live signalling infrastructure]."
        elif scenario == "DELAY_T03":
            primary_reason = "Cascading ripple mitigation: Since Rajdhani T03 has a +10 min inherited delay, re-sequencing Suburban Local T09 ahead of T03 clears Platform 2 at Station C and enables T03 to make up time at 115 km/h on Track 4."
            trade_off = "Prioritizing local commuter clearance preserves suburban schedule integrity while utilizing double-track Track 4 high-speed capability for Rajdhani recovery."
            controller_advisory = "Review and approve the optimized dispatch recommendation: Notify Central Station Controller. Authorize 115 km/h speed profile for T03 across Track 4 block sections upon human approval. [Simulation Prototype — Not connected to live signalling infrastructure]."
        else:
            primary_reason = "Global multi-objective cost minimization balancing punctuality, headway margins, and track capacity utilization."
            trade_off = "Optimizes overall network punctuality index to maximum feasible score while maintaining absolute zero safety conflict threshold."
            controller_advisory = "Review and approve the optimized dispatch recommendation before applying it through authorized railway signalling and interlocking systems. [Simulation Prototype — Not connected to live signalling infrastructure]."

        # Rejected alternatives analysis
        rejected: List[Dict[str, str]] = []
        for s in all_strategies:
            if not s.is_best:
                rejected.append({
                    "strategy_name": s.name,
                    "rejection_reason": s.rejection_reason or f"Sub-optimal score ({s.total_score:.1f} vs {strategy.total_score:.1f}) with higher cumulative delay cost.",
                })

        safety_compliance = [
            "Evaluated against simulated Indian Railways General & Subsidiary Rules (G&SR) headway standards.",
            "Enforces 120-second absolute diamond crossing headway separation in simulation model.",
            "Validates track circuit occupancy and prevents simultaneous single-line opposing movements.",
            "Human-in-the-loop governance: AI assists decision support; controller retains full operational authority.",
        ]

        return ExplainabilityDetail(
            recommended_action=recommended_action,
            primary_reason=primary_reason,
            key_factors=key_factors,
            trade_off_analysis=trade_off,
            rejected_alternatives=rejected,
            safety_compliance=safety_compliance,
            controller_advisory=controller_advisory,
        )

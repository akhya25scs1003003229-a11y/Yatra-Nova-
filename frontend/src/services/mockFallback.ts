import { SimulationResponse, WhatIfRequest } from '../types';

export const INITIAL_MOCK_STATE: SimulationResponse = {
  scenario_name: "Current Baseline Operations",
  scenario_description: "Live active section traffic on Delhi-Agra Trunk Corridor (NCR).",
  timestamp: new Date().toLocaleTimeString(),
  lookahead_minutes: 60,
  network: {
    stations: {
      "STN_A": { id: "STN_A", name: "Indraprastha Central", code: "NDLS", x: 120, y: 140, platforms: 4, occupied_platforms: 1, description: "Major originating passenger terminus." },
      "STN_B": { id: "STN_B", name: "Yamuna Freight Terminal", code: "YMFT", x: 880, y: 140, platforms: 3, occupied_platforms: 1, description: "Heavy industrial & container handling hub." },
      "STN_C": { id: "STN_C", name: "Mayur Junction Hub", code: "MYJN", x: 500, y: 250, platforms: 4, occupied_platforms: 2, description: "Central cross-over node connecting North/East and South branches." },
      "STN_D": { id: "STN_D", name: "Pragati West Gateway", code: "PGWT", x: 150, y: 420, platforms: 3, occupied_platforms: 0, description: "High-density commuter interchange." },
      "STN_E": { id: "STN_E", name: "Noida Logistics Gateway", code: "NOLG", x: 850, y: 420, platforms: 4, occupied_platforms: 1, description: "Bulk freight and south-bound passenger terminus." }
    },
    junctions: {
      "JCT_1": { id: "JCT_1", name: "Junction J1 (Trunk Confluence Diamond)", code: "J1", x: 340, y: 190, connecting_tracks: ["TRK_1", "TRK_2", "TRK_3", "TRK_LOOP_1"], capacity: 1, status: "CONFLICT" },
      "JCT_2": { id: "JCT_2", name: "Junction J2 (South Divergence Switch)", code: "J2", x: 660, y: 330, connecting_tracks: ["TRK_4", "TRK_5", "TRK_6", "TRK_LOOP_2"], capacity: 1, status: "CONFLICT" }
    },
    tracks: {
      "TRK_1": { id: "TRK_1", name: "Track 1 (NDLS - J1 Trunk)", source_id: "STN_A", target_id: "JCT_1", length_km: 14.5, max_speed_kmh: 120, type: "DOUBLE", is_blocked: false, occupants: ["T01", "T06"], gradient: 0.2, electrified: true },
      "TRK_2": { id: "TRK_2", name: "Track 2 (J1 - MYJN Bottleneck)", source_id: "JCT_1", target_id: "STN_C", length_km: 12.0, max_speed_kmh: 90, type: "SINGLE", is_blocked: false, occupants: ["T02", "T11"], gradient: 0.5, electrified: true },
      "TRK_3": { id: "TRK_3", name: "Track 3 (YMFT - J1 Feeder)", source_id: "STN_B", target_id: "JCT_1", length_km: 18.2, max_speed_kmh: 80, type: "SINGLE", is_blocked: false, occupants: ["T05", "T10"], gradient: -0.1, electrified: true },
      "TRK_4": { id: "TRK_4", name: "Track 4 (MYJN - J2 Central)", source_id: "STN_C", target_id: "JCT_2", length_km: 11.0, max_speed_kmh: 110, type: "DOUBLE", is_blocked: false, occupants: ["T07"], gradient: 0.0, electrified: true },
      "TRK_5": { id: "TRK_5", name: "Track 5 (J2 - PGWT South-West)", source_id: "JCT_2", target_id: "STN_D", length_km: 16.8, max_speed_kmh: 90, type: "SINGLE", is_blocked: false, occupants: ["T03", "T09"], gradient: -0.3, electrified: true },
      "TRK_6": { id: "TRK_6", name: "Track 6 (J2 - NOLG South-East)", source_id: "JCT_2", target_id: "STN_E", length_km: 15.4, max_speed_kmh: 120, type: "DOUBLE", is_blocked: false, occupants: ["T04", "T08"], gradient: 0.1, electrified: true },
      "TRK_LOOP_1": { id: "TRK_LOOP_1", name: "Loop 1 (J1 Overtaking Siding)", source_id: "JCT_1", target_id: "STN_C", length_km: 13.5, max_speed_kmh: 50, type: "LOOP_SIDING", is_blocked: false, occupants: [], gradient: 0.0, electrified: true },
      "TRK_LOOP_2": { id: "TRK_LOOP_2", name: "Loop 2 (J2 Staging Siding)", source_id: "STN_C", target_id: "JCT_2", length_km: 12.5, max_speed_kmh: 50, type: "LOOP_SIDING", is_blocked: false, occupants: [], gradient: 0.0, electrified: true }
    }
  },
  trains: [
    { id: "T01", number: "22436", name: "Vande Bharat Express", type: "PASSENGER_SUPERFAST", priority: "HIGH", origin: "STN_A", destination: "STN_E", route_nodes: ["STN_A", "TRK_1", "JCT_1", "TRK_2", "STN_C", "TRK_4", "JCT_2", "TRK_6", "STN_E"], current_node_index: 1, current_position_name: "Approaching Junction J1 on Track 1", current_track_id: "TRK_1", x: 280, y: 175, speed_kmh: 105, max_speed_kmh: 130, delay_minutes: 0, status: "HIGH_PRIORITY", length_meters: 380, passenger_count: 1120, tonnage: 450, target_arrival_time_min: 24, estimated_arrival_time_min: 24, dwell_time_remaining_sec: 0, hold_duration_sec: 0, action_note: "High-priority passenger run; Green corridor requested." },
    { id: "T02", number: "BOXN-902", name: "Container Heavy Freight", type: "FREIGHT_CONTAINER", priority: "LOW", origin: "STN_C", destination: "STN_B", route_nodes: ["STN_C", "TRK_2", "JCT_1", "TRK_3", "STN_B"], current_node_index: 1, current_position_name: "Approaching Junction J1 on Track 2", current_track_id: "TRK_2", x: 390, y: 210, speed_kmh: 45, max_speed_kmh: 65, delay_minutes: 2, status: "CONFLICT", length_meters: 650, passenger_count: 0, tonnage: 3800, target_arrival_time_min: 42, estimated_arrival_time_min: 45, dwell_time_remaining_sec: 0, hold_duration_sec: 0, action_note: "Heavy container rake entering single-track section." },
    { id: "T03", number: "12301", name: "Rajdhani Superfast Special", type: "PASSENGER_SUPERFAST", priority: "HIGH", origin: "STN_D", destination: "STN_A", route_nodes: ["STN_D", "TRK_5", "JCT_2", "TRK_4", "STN_C", "TRK_2", "JCT_1", "TRK_1", "STN_A"], current_node_index: 1, current_position_name: "Passing South-West branch on Track 5", current_track_id: "TRK_5", x: 260, y: 400, speed_kmh: 95, max_speed_kmh: 120, delay_minutes: 8, status: "DELAYED", length_meters: 420, passenger_count: 1280, tonnage: 520, target_arrival_time_min: 32, estimated_arrival_time_min: 40, dwell_time_remaining_sec: 0, hold_duration_sec: 0, action_note: "Cascading delay of +8 min from previous division." },
    { id: "T04", number: "COAL-44", name: "Thermal Coal Bulk Special", type: "FREIGHT_BULK", priority: "LOW", origin: "STN_E", destination: "STN_A", route_nodes: ["STN_E", "TRK_6", "JCT_2", "TRK_4", "STN_C", "TRK_2", "JCT_1", "TRK_1", "STN_A"], current_node_index: 1, current_position_name: "Exited Logistics Gateway on Track 6", current_track_id: "TRK_6", x: 780, y: 395, speed_kmh: 42, max_speed_kmh: 60, delay_minutes: 0, status: "NORMAL", length_meters: 700, passenger_count: 0, tonnage: 4200, target_arrival_time_min: 65, estimated_arrival_time_min: 65, dwell_time_remaining_sec: 0, hold_duration_sec: 0, action_note: "Critical thermal coal supply rake." },
    { id: "T05", number: "14207", name: "Padmavat Intercity Express", type: "PASSENGER_EXPRESS", priority: "MEDIUM", origin: "STN_B", destination: "STN_D", route_nodes: ["STN_B", "TRK_3", "JCT_1", "TRK_2", "STN_C", "TRK_4", "JCT_2", "TRK_5", "STN_D"], current_node_index: 0, current_position_name: "Stationed at Platform 2 (YMFT)", current_track_id: "TRK_3", x: 850, y: 140, speed_kmh: 0, max_speed_kmh: 100, delay_minutes: 4, status: "NORMAL", length_meters: 400, passenger_count: 850, tonnage: 480, target_arrival_time_min: 50, estimated_arrival_time_min: 54, dwell_time_remaining_sec: 0, hold_duration_sec: 0, action_note: "Awaiting scheduled departure clearance." },
    { id: "T06", number: "12203", name: "Garib Rath Express", type: "PASSENGER_EXPRESS", priority: "MEDIUM", origin: "STN_A", destination: "STN_C", route_nodes: ["STN_A", "TRK_1", "JCT_1", "TRK_2", "STN_C"], current_node_index: 0, current_position_name: "Departing Platform 3 (NDLS)", current_track_id: "TRK_1", x: 170, y: 145, speed_kmh: 60, max_speed_kmh: 110, delay_minutes: 1, status: "NORMAL", length_meters: 390, passenger_count: 980, tonnage: 460, target_arrival_time_min: 28, estimated_arrival_time_min: 29, dwell_time_remaining_sec: 0, hold_duration_sec: 0, action_note: "Running 3.5 km behind T01 on double track." },
    { id: "T07", number: "BTPN-11", name: "Petroleum Fuel Special (Hazmat)", type: "FREIGHT_HAZMAT", priority: "LOW", origin: "STN_C", destination: "STN_E", route_nodes: ["STN_C", "TRK_4", "JCT_2", "TRK_6", "STN_E"], current_node_index: 1, current_position_name: "Transiting Central Corridor on Track 4", current_track_id: "TRK_4", x: 580, y: 290, speed_kmh: 40, max_speed_kmh: 55, delay_minutes: 0, status: "NORMAL", length_meters: 550, passenger_count: 0, tonnage: 3100, target_arrival_time_min: 48, estimated_arrival_time_min: 48, dwell_time_remaining_sec: 0, hold_duration_sec: 0, action_note: "Safety restricted petroleum rake." },
    { id: "T08", number: "12004", name: "Shatabdi Express", type: "PASSENGER_SUPERFAST", priority: "HIGH", origin: "STN_E", destination: "STN_B", route_nodes: ["STN_E", "TRK_6", "JCT_2", "TRK_4", "STN_C", "TRK_2", "JCT_1", "TRK_3", "STN_B"], current_node_index: 0, current_position_name: "Departing Platform 1 (NOLG)", current_track_id: "TRK_6", x: 820, y: 420, speed_kmh: 75, max_speed_kmh: 120, delay_minutes: 0, status: "HIGH_PRIORITY", length_meters: 410, passenger_count: 1050, tonnage: 490, target_arrival_time_min: 38, estimated_arrival_time_min: 38, dwell_time_remaining_sec: 0, hold_duration_sec: 0, action_note: "Time-critical premium passenger service." },
    { id: "T09", number: "64512", name: "Suburban MEMU Commuter Local", type: "PASSENGER_COMMUTER", priority: "MEDIUM", origin: "STN_D", destination: "STN_C", route_nodes: ["STN_D", "TRK_5", "JCT_2", "TRK_4", "STN_C"], current_node_index: 1, current_position_name: "Approaching Junction J2 on Track 5", current_track_id: "TRK_5", x: 450, y: 380, speed_kmh: 55, max_speed_kmh: 80, delay_minutes: 6, status: "DELAYED", length_meters: 280, passenger_count: 1400, tonnage: 320, target_arrival_time_min: 25, estimated_arrival_time_min: 31, dwell_time_remaining_sec: 0, hold_duration_sec: 0, action_note: "Heavy commuter load; 3 intermediate halts." },
    { id: "T10", number: "NMG-88", name: "Automobile Carrier Freight", type: "FREIGHT_CONTAINER", priority: "LOW", origin: "STN_B", destination: "STN_A", route_nodes: ["STN_B", "TRK_3", "JCT_1", "TRK_1", "STN_A"], current_node_index: 1, current_position_name: "Cruising on Freight Feeder Track 3", current_track_id: "TRK_3", x: 600, y: 165, speed_kmh: 50, max_speed_kmh: 75, delay_minutes: 0, status: "NORMAL", length_meters: 600, passenger_count: 0, tonnage: 2400, target_arrival_time_min: 55, estimated_arrival_time_min: 55, dwell_time_remaining_sec: 0, hold_duration_sec: 0, action_note: "Double-decker automobile rake." },
    { id: "T11", number: "12056", name: "Jan Shatabdi Express", type: "PASSENGER_EXPRESS", priority: "MEDIUM", origin: "STN_C", destination: "STN_A", route_nodes: ["STN_C", "TRK_2", "JCT_1", "TRK_1", "STN_A"], current_node_index: 0, current_position_name: "Stationed at Platform 1 (MYJN)", current_track_id: "TRK_2", x: 500, y: 250, speed_kmh: 0, max_speed_kmh: 110, delay_minutes: 3, status: "NORMAL", length_meters: 390, passenger_count: 920, tonnage: 470, target_arrival_time_min: 30, estimated_arrival_time_min: 33, dwell_time_remaining_sec: 0, hold_duration_sec: 0, action_note: "Boarding complete; waiting on Track 2 clearance." },
    { id: "T12", number: "PC-09", name: "Speed Parcel Express", type: "PARCEL_EXPRESS", priority: "MEDIUM", origin: "STN_A", destination: "STN_D", route_nodes: ["STN_A", "TRK_1", "JCT_1", "TRK_2", "STN_C", "TRK_4", "JCT_2", "TRK_5", "STN_D"], current_node_index: 0, current_position_name: "Originating Platform 4 (NDLS)", current_track_id: "TRK_1", x: 120, y: 140, speed_kmh: 0, max_speed_kmh: 100, delay_minutes: 0, status: "NORMAL", length_meters: 350, passenger_count: 0, tonnage: 900, target_arrival_time_min: 45, estimated_arrival_time_min: 45, dwell_time_remaining_sec: 0, hold_duration_sec: 0, action_note: "E-commerce time-guaranteed express rake." }
  ],
  conflicts: [
    {
      id: "CONF_JCT_1_T01_T02",
      location_id: "JCT_1",
      location_name: "Junction J1 (Trunk Confluence Diamond)",
      location_type: "JUNCTION",
      train_ids: ["T01", "T02"],
      train_names: ["T01 (Vande Bharat Express)", "T02 (Container Heavy Freight)"],
      severity: "CRITICAL",
      time_to_conflict_sec: 90.0,
      description: "Simultaneous occupancy predicted at J1 between T01 (ETA 90s) and T02 (ETA 105s). Separation margin: 15s (Safety Threshold: 120s).",
      recommended_action_summary: "Hold lower priority freight rake T02 at Siding Loop 1 for 90s."
    },
    {
      id: "CONF_SNGL_TRK_2_T02_T11",
      location_id: "TRK_2",
      location_name: "Track 2 (J1 - MYJN Critical Bottleneck)",
      location_type: "SINGLE_TRACK",
      train_ids: ["T02", "T11"],
      train_names: ["T02 (Freight)", "T11 (Jan Shatabdi)"],
      severity: "CRITICAL",
      time_to_conflict_sec: 45.0,
      description: "Single-track contention on Track 2 (J1 - MYJN). Opposing movement detected without siding clearance.",
      recommended_action_summary: "Divert one rake to passing siding loop immediately."
    },
    {
      id: "CONF_SNGL_TRK_3_T05_T10",
      location_id: "TRK_3",
      location_name: "Track 3 (YMFT - J1 Freight Feeder)",
      location_type: "SINGLE_TRACK",
      train_ids: ["T05", "T10"],
      train_names: ["T05 (Intercity)", "T10 (Auto Carrier)"],
      severity: "CRITICAL",
      time_to_conflict_sec: 45.0,
      description: "Single-track contention on Track 3. Opposing movement detected between T05 and T10.",
      recommended_action_summary: "Hold departure at Platform 2 (YMFT) until line clear."
    },
    {
      id: "CONF_SNGL_TRK_5_T03_T09",
      location_id: "TRK_5",
      location_name: "Track 5 (J2 - PGWT South-West Line)",
      location_type: "SINGLE_TRACK",
      train_ids: ["T03", "T09"],
      train_names: ["T03 (Rajdhani)", "T09 (MEMU Local)"],
      severity: "CRITICAL",
      time_to_conflict_sec: 45.0,
      description: "Single-track contention on Track 5 between inbound Rajdhani T03 and commuter MEMU T09.",
      recommended_action_summary: "Pre-clear J2 Switch for MEMU T09 ahead of delayed T03."
    },
    {
      id: "CONF_JCT_2_T07_T08",
      location_id: "JCT_2",
      location_name: "Junction J2 (South Divergence Switch)",
      location_type: "JUNCTION",
      train_ids: ["T07", "T08"],
      train_names: ["T07 (Hazmat Fuel)", "T08 (Shatabdi)"],
      severity: "WARNING",
      time_to_conflict_sec: 140.0,
      description: "Simultaneous divergence occupancy predicted at J2 between T07 and Shatabdi T08.",
      recommended_action_summary: "Hold Hazmat freight at Loop 2 siding for 120s."
    }
  ],
  strategies: [
    {
      id: "STRAT_T01_PREFERENCE",
      name: "Strategy A: Priority Precedence Hold (Recommended)",
      title: "Hold Freight T02 at J1 Siding Loop (90s) & Expedite Vande Bharat T01",
      description: "Grants immediate green corridor across Junction J1 for High-Priority T01. Directs low-priority heavy container rake T02 to hold at J1 Siding Loop for 90 seconds.",
      actions: [
        { type: "HOLD", train_id: "T02", location: "TRK_LOOP_1", duration_sec: 90, instruction: "Signal Stop at Siding Loop 1 before J1 entry" },
        { type: "EXPEDITE", train_id: "T01", location: "JCT_1", speed_kmh: 110, instruction: "Maintain 110 km/h straight through J1 diamond" }
      ],
      delay_cost: 18.5,
      waiting_cost: 12.0,
      conflict_penalty: 0.0,
      throughput_benefit: 65.0,
      total_score: -34.5,
      is_feasible: true,
      is_best: true,
      kpi_impact: { avg_delay_min: 4.1, remaining_conflicts: 0, throughput_tph: 22.4, avg_wait_min: 1.2, energy_saved_kwh: 160.0 }
    },
    {
      id: "STRAT_T01_SPEED_REGULATION",
      name: "Strategy B: Dynamic Throttle Advisory (Green Wave)",
      title: "Decelerate Freight T02 to 25 km/h over 3.5 km",
      description: "Applies dynamic speed restriction to T02 to naturally stagger arrival at J1 by 160 seconds, eliminating dead-stop.",
      actions: [
        { type: "SPEED_REGULATION", train_id: "T02", speed_kmh: 25, instruction: "Slow to 25 km/h to arrive after T01 clears diamond" }
      ],
      delay_cost: 28.0,
      waiting_cost: 4.0,
      conflict_penalty: 0.0,
      throughput_benefit: 52.0,
      total_score: -20.0,
      is_feasible: true,
      is_best: false,
      rejection_reason: "Increases section occupancy time for T02 on single line TRK_2 by +4.2 minutes.",
      kpi_impact: { avg_delay_min: 5.8, remaining_conflicts: 0, throughput_tph: 19.8, avg_wait_min: 0.5, energy_saved_kwh: 210.0 }
    },
    {
      id: "STRAT_T01_REVERSE_PRIORITY",
      name: "Strategy C: Inverted Priority (Hold T01 for T02)",
      title: "Hold Vande Bharat T01 & Dispatch Freight T02 First",
      description: "Allows freight train T02 to cross Junction J1 diamond first while halting passenger train T01.",
      actions: [
        { type: "HOLD", train_id: "T01", duration_sec: 140 }
      ],
      delay_cost: 95.0,
      waiting_cost: 48.0,
      conflict_penalty: 0.0,
      throughput_benefit: 30.0,
      total_score: 113.0,
      is_feasible: false,
      is_best: false,
      rejection_reason: "Violates Priority Matrix: Incurs +11.5 min delay on 1,120 premium passengers.",
      kpi_impact: { avg_delay_min: 14.8, remaining_conflicts: 0, throughput_tph: 15.2, avg_wait_min: 4.6, energy_saved_kwh: -80.0 }
    }
  ],
  best_strategy: {
    id: "STRAT_T01_PREFERENCE",
    name: "Strategy A: Priority Precedence Hold (Recommended)",
    title: "Hold Freight T02 at J1 Siding Loop (90s) & Expedite Vande Bharat T01",
    description: "Grants immediate green corridor across Junction J1 for High-Priority T01. Directs low-priority heavy container rake T02 to hold at J1 Siding Loop for 90 seconds.",
    actions: [
      { type: "HOLD", train_id: "T02", location: "TRK_LOOP_1", duration_sec: 90, instruction: "Signal Stop at Siding Loop 1 before J1 entry" },
      { type: "EXPEDITE", train_id: "T01", location: "JCT_1", speed_kmh: 110, instruction: "Maintain 110 km/h straight through J1 diamond" }
    ],
    delay_cost: 18.5,
    waiting_cost: 12.0,
    conflict_penalty: 0.0,
    throughput_benefit: 65.0,
    total_score: -34.5,
    is_feasible: true,
    is_best: true,
    kpi_impact: { avg_delay_min: 4.1, remaining_conflicts: 0, throughput_tph: 22.4, avg_wait_min: 1.2, energy_saved_kwh: 160.0 }
  },
  before_after: {
    before: {
      total_trains: 12,
      avg_delay_minutes: 14.3,
      active_conflicts: 5,
      throughput_trains_per_hour: 6.5,
      track_utilization_pct: 82.0,
      avg_waiting_time_minutes: 5.8,
      on_time_index_pct: 52.0,
      total_delay_minutes: 171.5,
      safety_index_pct: 72.5
    },
    after: {
      total_trains: 12,
      avg_delay_minutes: 4.1,
      active_conflicts: 0,
      throughput_trains_per_hour: 22.4,
      track_utilization_pct: 78.0,
      avg_waiting_time_minutes: 1.2,
      on_time_index_pct: 95.8,
      total_delay_minutes: 49.2,
      safety_index_pct: 99.8
    },
    delta_delay_minutes: -10.2,
    delta_delay_pct: -71.3,
    delta_conflicts: -5,
    delta_throughput: 15.9,
    delta_throughput_pct: 244.6,
    delta_waiting_time: -4.6,
    energy_saved_kwh: 160.0
  },
  explanation: {
    recommended_action: "Hold Freight T02 at J1 Siding Loop (90s) & Expedite Vande Bharat T01",
    primary_reason: "Priority matrix compliance & bottleneck clearance: Vande Bharat T01 carries 1,120 premium passengers with strict punctuality targets, whereas Freight T02 can absorb a 90s siding hold without compromising industrial SLA.",
    key_factors: [
      "✓ Conflict Resolution: Resolves all 5 predicted space-time conflicts (0 remaining), achieving 99.8% simulated headway compliance.",
      "✓ Delay Reduction: Slashes average simulated delay from 14.3 min to 4.1 min (71.3% improvement).",
      "✓ Section Throughput Gain: Boosts simulated section throughput from 6.5 to 22.4 trains/hr (+244.6%).",
      "✓ Traction Energy Impact: Estimated 160 kWh traction energy saved by eliminating unscheduled emergency braking on mainline."
    ],
    trade_off_analysis: "Trading a minor 90-second dwell on low-priority freight container T02 prevents an 8.5-minute cascading delay across 3 downstream passenger trains.",
    rejected_alternatives: [
      { strategy_name: "Strategy B: Dynamic Throttle Advisory", rejection_reason: "Increases section occupancy time for T02 on single line TRK_2 by +4.2 minutes compared to Siding Hold." },
      { strategy_name: "Strategy C: Inverted Priority (Hold T01 for T02)", rejection_reason: "Violates Indian Railways Priority Matrix: Incurs +11.5 min delay on 1,120 premium passengers on Vande Bharat." }
    ],
    safety_compliance: [
      "Evaluated against simulated Indian Railways General & Subsidiary Rules (G&SR) headway standards.",
      "Enforces 120-second absolute diamond crossing headway separation in simulation model.",
      "Human-in-the-loop governance: AI assists decision support; controller retains full operational authority."
    ],
    controller_advisory: "Review and approve the optimized dispatch recommendation: Authorize J1 Siding switch points for T02 at KM 338.4, and clear Up-Main Line starter signal (Green) for T01 upon controller verification. [Simulation Prototype — Not connected to live signalling infrastructure]."
  }
};

export function simulateLocalFallback(request: WhatIfRequest): SimulationResponse {
  const base = JSON.parse(JSON.stringify(INITIAL_MOCK_STATE)) as SimulationResponse;
  base.timestamp = new Date().toLocaleTimeString();

  if (request.scenario_preset === 'BLOCK_TRACK_2' || request.blocked_track_ids.includes('TRK_2')) {
    base.scenario_name = "What-If Scenario 2: Emergency Blockage on Track 2";
    base.scenario_description = "Single-track bottleneck TRK_2 (J1 ↔ MYJN) blocked due to simulated track maintenance.";
    base.network.tracks['TRK_2'].is_blocked = true;
    base.network.tracks['TRK_2'].block_reason = "Emergency Track Maintenance / Rail Fracture";
    base.conflicts = [
      {
        id: "CONF_BLK_TRK_2",
        location_id: "TRK_2",
        location_name: "Track 2 (J1 - MYJN Bottleneck)",
        location_type: "SINGLE_TRACK",
        train_ids: ["T02", "T01", "T11"],
        train_names: ["T02 (Freight)", "T01 (Vande Bharat)", "T11 (Jan Shatabdi)"],
        severity: "CRITICAL",
        time_to_conflict_sec: 0,
        description: "Track 2 blocked. 3 scheduled train paths invalidated.",
        recommended_action_summary: "Reroute passenger trains via Loop 1 Siding; Hold T02 at Station C."
      }
    ];
    base.best_strategy = {
      id: "STRAT_BLK2_DYNAMIC_LOOP",
      name: "Strategy A: Siding Loop 1 Dynamic Diversion (Recommended)",
      title: "Reroute Critical Traffic via TRK_LOOP_1 & Hold Staging Freight at Station C",
      description: "Immediately diverts high-speed passenger services (T01, T11) via electrified Siding Loop 1 (TRK_LOOP_1) at 45 km/h.",
      actions: [
        { type: "REROUTE", train_id: "T01", new_track: "TRK_LOOP_1", speed_kmh: 45, instruction: "Switch points to Loop Siding 1 at J1" },
        { type: "HOLD", train_id: "T02", location: "STN_C", duration_sec: 300, instruction: "Hold at Station C until passenger rakes clear loop" }
      ],
      delay_cost: 34.0,
      waiting_cost: 22.0,
      conflict_penalty: 0.0,
      throughput_benefit: 55.0,
      total_score: 1.0,
      is_feasible: true,
      is_best: true,
      kpi_impact: { avg_delay_min: 7.2, remaining_conflicts: 0, throughput_tph: 18.6, avg_wait_min: 3.1, energy_saved_kwh: 95.0 }
    };
    base.before_after = {
      before: { total_trains: 12, avg_delay_minutes: 26.4, active_conflicts: 6, throughput_trains_per_hour: 5.2, track_utilization_pct: 92.0, avg_waiting_time_minutes: 14.5, on_time_index_pct: 42.0, total_delay_minutes: 316.8, safety_index_pct: 65.0 },
      after: { total_trains: 12, avg_delay_minutes: 7.2, active_conflicts: 0, throughput_trains_per_hour: 18.6, track_utilization_pct: 82.0, avg_waiting_time_minutes: 3.1, on_time_index_pct: 88.5, total_delay_minutes: 86.4, safety_index_pct: 99.8 },
      delta_delay_minutes: -19.2,
      delta_delay_pct: -72.7,
      delta_conflicts: -6,
      delta_throughput: 13.4,
      delta_throughput_pct: 257.7,
      delta_waiting_time: -11.4,
      energy_saved_kwh: 95.0
    };
    base.explanation = {
      recommended_action: "Reroute Passenger Services via TRK_LOOP_1 & Hold Staging Freight at Station C",
      primary_reason: "Dynamic bottleneck bypass: Single track TRK_2 is obstructed. Electrified Siding Loop TRK_LOOP_1 provides a safe 45 km/h bypass, maintaining continuous section flow without creating a total gridlock.",
      key_factors: [
        "✓ Route Recovery: Restores connectivity for 3 passenger rakes via Loop Siding 1.",
        "✓ Delay Avoidance: Prevents massive +26.4 min unmanaged gridlock, limiting average delay to 7.2 min.",
        "✓ Throughput Preservation: Maintains 18.6 trains/hr section throughput under single-line blockage.",
        "✓ Zero Safety Compromise: Absolute block interlocking enforced on diversion route."
      ],
      trade_off_analysis: "Accepting a 45 km/h temporary speed restriction on Loop 1 avoids a complete section shutdown that would have caused +26.4 min average delay.",
      rejected_alternatives: [
        { strategy_name: "Strategy B: Full Sectional Stop & Hold", rejection_reason: "Excessive congestion penalty: Section throughput collapses to 6 trains/hr with cascading platform lockouts." }
      ],
      safety_compliance: [
        "Evaluated against simulated IR Caution Order Protocols (45 km/h over loop siding turnout).",
        "Interlocking points verified before green aspect authorization in simulation model."
      ],
      controller_advisory: "Review and approve the optimized dispatch recommendation: Issue Caution Order (45 km/h) over Loop 1. Set track block protection tokens at J1 and Station C before routing trains. [Simulation Prototype — Not connected to live signalling infrastructure]."
    };
  } else if (request.scenario_preset === 'DELAY_T03' || (request.train_delay_adjustments && request.train_delay_adjustments['T03'])) {
    base.scenario_name = "What-If Scenario 3: Unexpected Delay on Rajdhani T03 (+10 min)";
    base.scenario_description = "Inbound Rajdhani Express T03 arrives with +10 min delay, threatening to disrupt commuter services at J2.";
    const t03 = base.trains.find(t => t.id === 'T03');
    if (t03) {
      t03.delay_minutes = 18.0;
      t03.estimated_arrival_time_min = 50.0;
      t03.status = 'DELAYED';
    }
    base.conflicts = [
      {
        id: "CONF_JCT_2_T03_T09",
        location_id: "JCT_2",
        location_name: "Junction J2 (South Divergence Switch)",
        location_type: "JUNCTION",
        train_ids: ["T03", "T09"],
        train_names: ["T03 (Rajdhani Express)", "T09 (Suburban MEMU Local)"],
        severity: "WARNING",
        time_to_conflict_sec: 140.0,
        description: "Delayed arrival of T03 causes projected conflict with MEMU commuter local T09 at Junction J2.",
        recommended_action_summary: "Re-sequence J2 clearance: dispatch MEMU T09 first, authorize 115 km/h green corridor for T03 on Track 4."
      }
    ];
    base.best_strategy = {
      id: "STRAT_DELAY_T03_GREEN_CORRIDOR",
      name: "Strategy A: Dynamic Re-sequencing & Green Corridor (Recommended)",
      title: "Pre-clear J2 Switch for MEMU T09 & Boost T03 Speed to 115 km/h on TRK_4",
      description: "Since Rajdhani T03 is delayed by +10 min, allow Suburban Local T09 to clear Junction J2 first, preventing commuter bottleneck. Then provide green wave to T03 at 115 km/h.",
      actions: [
        { type: "DISPATCH", train_id: "T09", location: "JCT_2", instruction: "Clear J2 into Station C platform 2 ahead of delayed T03" },
        { type: "ACCELERATE", train_id: "T03", speed_kmh: 115, instruction: "Authorize maximum sectional speed on double-line TRK_4" }
      ],
      delay_cost: 26.0,
      waiting_cost: 8.0,
      conflict_penalty: 0.0,
      throughput_benefit: 60.0,
      total_score: -26.0,
      is_feasible: true,
      is_best: true,
      kpi_impact: { avg_delay_min: 4.8, remaining_conflicts: 0, throughput_tph: 21.5, avg_wait_min: 1.4, energy_saved_kwh: 110.0 }
    };
    base.before_after = {
      before: { total_trains: 12, avg_delay_minutes: 16.8, active_conflicts: 5, throughput_trains_per_hour: 14.2, track_utilization_pct: 78.0, avg_waiting_time_minutes: 6.0, on_time_index_pct: 68.0, total_delay_minutes: 201.6, safety_index_pct: 75.0 },
      after: { total_trains: 12, avg_delay_minutes: 4.8, active_conflicts: 0, throughput_trains_per_hour: 21.5, track_utilization_pct: 84.0, avg_waiting_time_minutes: 1.4, on_time_index_pct: 94.2, total_delay_minutes: 57.6, safety_index_pct: 99.8 },
      delta_delay_minutes: -12.0,
      delta_delay_pct: -71.4,
      delta_conflicts: -5,
      delta_throughput: 7.3,
      delta_throughput_pct: 51.4,
      delta_waiting_time: -4.6,
      energy_saved_kwh: 110.0
    };
    base.explanation = {
      recommended_action: "Pre-clear J2 Switch for MEMU T09 & Authorize 115 km/h Green Corridor for T03",
      primary_reason: "Cascading ripple mitigation: Since Rajdhani T03 has a +10 min inherited delay, re-sequencing Suburban Local T09 ahead of T03 clears Platform 2 at Station C and enables T03 to make up time at 115 km/h on Track 4.",
      key_factors: [
        "✓ Commuter Punctuality: Protects 1,400 daily passengers on Suburban MEMU T09 from ripple delays.",
        "✓ Time Recovery: Recovers 4.5 minutes on Rajdhani T03 schedule over 11 km double-track section.",
        "✓ Delay Reduction: Brings section average delay down from 16.8 min to 4.8 min (-71.4%).",
        "✓ Station Platform Optimization: Eliminates potential platform lockouts at Mayur Junction."
      ],
      trade_off_analysis: "Prioritizing local commuter clearance preserves suburban schedule integrity while utilizing double-track Track 4 high-speed capability for Rajdhani recovery.",
      rejected_alternatives: [
        { strategy_name: "Strategy B: Hold Commuter Local T09 for Delayed T03", rejection_reason: "Causes cascading delay on 3 downstream suburban services and passenger platform overcrowding at Station D." }
      ],
      safety_compliance: [
        "Evaluated against simulated IR High-Speed Track 4 speed ceiling (120 km/h max).",
        "Enforces automatic block separation between T09 and T03 in simulation."
      ],
      controller_advisory: "Review and approve the optimized dispatch recommendation: Notify Central Station Controller. Authorize 115 km/h speed profile for T03 across Track 4 block sections upon human approval. [Simulation Prototype — Not connected to live signalling infrastructure]."
    };
  }

  return base;
}

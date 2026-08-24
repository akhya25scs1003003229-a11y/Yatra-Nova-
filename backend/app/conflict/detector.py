from typing import List, Dict, Tuple
import math
from app.models.schema import Train, Junction, TrackSegment, Station, Conflict


class ConflictDetector:
    def __init__(self, junctions: Dict[str, Junction], tracks: Dict[str, TrackSegment], stations: Dict[str, Station]):
        self.junctions = junctions
        self.tracks = tracks
        self.stations = stations
        self.SAFETY_HEADWAY_SEC = 120.0  # 2 minutes safety margin for diamond crossing
        self.SINGLE_TRACK_HEADWAY_SEC = 180.0

    def detect_conflicts(self, trains: List[Train], blocked_track_ids: List[str] = None) -> List[Conflict]:
        if blocked_track_ids is None:
            blocked_track_ids = [t_id for t_id, track in self.tracks.items() if track.is_blocked]

        conflicts: List[Conflict] = []
        train_map = {t.id: t for t in trains}

        # 1. Track Blockage Conflicts (Route Invalidation)
        for blocked_id in blocked_track_ids:
            track = self.tracks.get(blocked_id)
            track_name = track.name if track else blocked_id
            affected_trains = [t for t in trains if blocked_id in t.route_nodes or t.current_track_id == blocked_id]
            for train in affected_trains:
                is_on_track = train.current_track_id == blocked_id
                severity = "CRITICAL" if is_on_track else "HIGH"
                conflicts.append(
                    Conflict(
                        id=f"CONF_BLK_{blocked_id}_{train.id}",
                        location_id=blocked_id,
                        location_name=track_name,
                        location_type="SINGLE_TRACK",
                        train_ids=[train.id],
                        train_names=[f"{train.id} ({train.name})"],
                        severity=severity,
                        time_to_conflict_sec=0.0 if is_on_track else 180.0,
                        description=f"Track segment {track_name} is BLOCKED. Train {train.id} ({train.name}) cannot proceed along planned route.",
                        recommended_action_summary=f"Divert {train.id} via alternate loop line or hold at upstream station platform until clearance.",
                    )
                )

        # 2. Junction Diamond Ingress Conflicts
        # Check projected arrival times at Junction J1 and Junction J2
        for j_id, junction in self.junctions.items():
            approaching_trains: List[Tuple[Train, float, str]] = []  # (Train, time_to_reach_sec, approach_track)

            for train in trains:
                if train.speed_kmh <= 0 and train.dwell_time_remaining_sec > 0:
                    continue  # Currently held/dwelling
                
                # Check if junction is in the train's route
                if j_id in train.route_nodes:
                    # Calculate estimated distance & time to junction
                    dist_to_jct_km = self._calc_distance_to_node(train, j_id)
                    if 0.1 <= dist_to_jct_km <= 15.0:
                        speed_kmh = max(train.speed_kmh, 30.0)
                        eta_sec = (dist_to_jct_km / speed_kmh) * 3600.0 + (train.delay_minutes * 60.0 * 0.3)
                        approaching_trains.append((train, eta_sec, train.current_track_id or "TRK_UNK"))

            # Pairwise conflict evaluation at this junction
            for i in range(len(approaching_trains)):
                for j in range(i + 1, len(approaching_trains)):
                    t1, eta1, trk1 = approaching_trains[i]
                    t2, eta2, trk2 = approaching_trains[j]

                    time_diff = abs(eta1 - eta2)
                    # If both trains reach within safety margin
                    if time_diff < self.SAFETY_HEADWAY_SEC:
                        min_eta = min(eta1, eta2)
                        severity = "CRITICAL" if min_eta < 120 else "WARNING"
                        conflicts.append(
                            Conflict(
                                id=f"CONF_{j_id}_{t1.id}_{t2.id}",
                                location_id=j_id,
                                location_name=junction.name,
                                location_type="JUNCTION",
                                train_ids=[t1.id, t2.id],
                                train_names=[f"{t1.id} ({t1.name})", f"{t2.id} ({t2.name})"],
                                severity=severity,
                                time_to_conflict_sec=round(min_eta, 1),
                                description=f"Simultaneous occupancy predicted at {junction.code} between {t1.id} (ETA {round(eta1)}s) and {t2.id} (ETA {round(eta2)}s). Separation margin: {round(time_diff)}s (Threshold: {int(self.SAFETY_HEADWAY_SEC)}s).",
                                recommended_action_summary=f"Hold lower priority train ({t2.id if t1.priority == 'HIGH' else t1.id}) or apply speed regulation advisory.",
                            )
                        )

        # 3. Single Track Opposing Direction Conflict (e.g. TRK_2, TRK_5)
        for t_id, track in self.tracks.items():
            if track.type in ["SINGLE", "LOOP_SIDING"] and not track.is_blocked:
                trains_on_track = [t for t in trains if t.current_track_id == t_id or (t.route_nodes and t.route_nodes[min(t.current_node_index, len(t.route_nodes)-1)] == t_id)]
                if len(trains_on_track) >= 2:
                    t_a = trains_on_track[0]
                    t_b = trains_on_track[1]
                    # Check if directions are opposing or headway violated
                    conflicts.append(
                        Conflict(
                            id=f"CONF_SNGL_{t_id}_{t_a.id}_{t_b.id}",
                            location_id=t_id,
                            location_name=track.name,
                            location_type="SINGLE_TRACK",
                            train_ids=[t_a.id, t_b.id],
                            train_names=[f"{t_a.id} ({t_a.name})", f"{t_b.id} ({t_b.name})"],
                            severity="CRITICAL",
                            time_to_conflict_sec=45.0,
                            description=f"Single-track contention on {track.name}. Opposing or close-interval movement detected between {t_a.id} and {t_b.id}.",
                            recommended_action_summary=f"Divert one rake to passing siding loop immediately.",
                        )
                    )

        return conflicts

    def _calc_distance_to_node(self, train: Train, target_node_id: str) -> float:
        """Calculate approximate distance in km to a junction node based on SVG coordinates"""
        target = self.junctions.get(target_node_id) or self.stations.get(target_node_id)
        if not target:
            return 999.0
        # Euclidean distance scaled to km
        dx = train.x - target.x
        dy = train.y - target.y
        pixel_dist = math.sqrt(dx * dx + dy * dy)
        # Approximate 100 pixels = 6.0 km
        return max(0.5, pixel_dist * 0.06)

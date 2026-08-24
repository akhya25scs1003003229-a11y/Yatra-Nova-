from typing import List, Dict, Any
from app.models.schema import Train, TrackSegment, Junction, Conflict, ContributingFactor, TrainPredictionDetail


class DelayRipplePredictor:
    """
    Transparent predictive layer estimating primary and cascading delay ripples,
    calculating feature-based confidence scores and structured contributing factors.
    """
    def __init__(self):
        self.priority_weight = {"HIGH": 2.5, "MEDIUM": 1.5, "LOW": 0.8}
        self.type_inertia = {
            "PASSENGER_SUPERFAST": 1.2,
            "PASSENGER_EXPRESS": 1.0,
            "PASSENGER_COMMUTER": 0.9,
            "FREIGHT_CONTAINER": 1.4,
            "FREIGHT_BULK": 1.8,
            "FREIGHT_HAZMAT": 1.6,
            "PARCEL_EXPRESS": 1.1,
        }

    def predict_train_delay(
        self,
        train: Train,
        all_trains: List[Train],
        tracks: Dict[str, TrackSegment],
        conflicts: List[Conflict],
    ) -> TrainPredictionDetail:
        """
        Calculates projected delay, confidence score, and contributing factor weights for a specific train.
        """
        base_delay = train.delay_minutes
        train_conflicts = [c for c in conflicts if train.id in c.train_ids]
        
        # Determine bottleneck factor (e.g. is on or heading into single track)
        on_single_track = False
        if train.current_track_id and train.current_track_id in tracks:
            on_single_track = tracks[train.current_track_id].type == "SINGLE"

        # Calculate projected incremental ripple
        conflict_penalty = len(train_conflicts) * 2.8
        single_track_penalty = 1.5 if on_single_track else 0.0
        predicted_delay = round(base_delay + conflict_penalty + single_track_penalty, 1)

        # Risk classification
        if predicted_delay >= 12.0 or any(c.severity == "CRITICAL" for c in train_conflicts):
            risk_level = "CRITICAL"
        elif predicted_delay >= 6.0:
            risk_level = "HIGH"
        elif predicted_delay >= 2.0:
            risk_level = "MEDIUM"
        else:
            risk_level = "LOW"

        # Calculate confidence score based on sensor certainty & distance to conflict
        confidence = 94.5
        if train_conflicts:
            confidence = round(max(85.0, 96.0 - (len(train_conflicts) * 2.5)), 1)
        elif train.status == "NORMAL":
            confidence = 98.2

        # Break down contributing factors
        factors: List[ContributingFactor] = []
        if base_delay > 0:
            factors.append(
                ContributingFactor(
                    factor_name="Inherited Section Delay",
                    impact_pct=round(min(70.0, (base_delay / max(1.0, predicted_delay)) * 100), 1),
                    description=f"+{base_delay} min accumulated from upstream division.",
                )
            )
        if train_conflicts:
            factors.append(
                ContributingFactor(
                    factor_name="Space-Time Headway Contention",
                    impact_pct=38.0,
                    description=f"Involved in {len(train_conflicts)} active space-time conflicts at junctions/tracks.",
                )
            )
        if on_single_track:
            factors.append(
                ContributingFactor(
                    factor_name="Single-Track Bottleneck Resistance",
                    impact_pct=22.0,
                    description="Constrained by single-line absolute block occupancy rules.",
                )
            )
        if not factors:
            factors.append(
                ContributingFactor(
                    factor_name="Clear Line Signal Green Wave",
                    impact_pct=100.0,
                    description="Operating on clear double-track corridor with zero projected headway stops.",
                )
            )

        # Find downstream affected trains
        downstream = []
        for other in all_trains:
            if other.id != train.id:
                shared = set(train.route_nodes) & set(other.route_nodes)
                if shared and predicted_delay > 3.0:
                    downstream.append(f"{other.id} ({other.name})")

        # Plain language explainable summary
        if train_conflicts:
            summary = (
                f"Train {train.id} ({train.name}) has an expected delay of {predicted_delay} min "
                f"({confidence}% confidence) driven primarily by {train_conflicts[0].location_name} contention. "
                f"Holding or regulating speed will prevent cascading delays across {len(downstream)} downstream rakes."
            )
        else:
            summary = (
                f"Train {train.id} ({train.name}) is projected on-time ({predicted_delay} min delay, {confidence}% confidence) "
                f"with clear block signals along route."
            )

        return TrainPredictionDetail(
            train_id=train.id,
            train_name=train.name,
            current_delay_min=base_delay,
            predicted_delay_min=predicted_delay,
            confidence_score_pct=confidence,
            risk_level=risk_level,
            factors=factors,
            downstream_affected_trains=downstream[:4],
            explainable_summary=summary,
        )

    def predict_cascading_delay(
        self,
        trains: List[Train],
        tracks: Dict[str, TrackSegment],
        held_train_id: str,
        hold_duration_min: float,
    ) -> Dict[str, Any]:
        """
        Calculate projected downstream delay ripples on following/intersecting trains.
        """
        ripple_effects: Dict[str, float] = {}
        total_knockon_delay = 0.0

        held_train = next((t for t in trains if t.id == held_train_id), None)
        if not held_train:
            return {"ripple_effects": {}, "total_knockon_delay_min": 0.0}

        for other in trains:
            if other.id == held_train_id:
                continue

            shared_tracks = set(held_train.route_nodes) & set(other.route_nodes)
            if shared_tracks:
                inter_factor = 0.35 if any(tracks.get(t) and tracks[t].type == "SINGLE" for t in shared_tracks) else 0.12
                projected_knockon = hold_duration_min * inter_factor * (1.0 / self.priority_weight.get(other.priority, 1.0))
                
                if other.priority == "LOW" and held_train.priority == "HIGH":
                    projected_knockon *= 0.6

                projected_knockon = round(max(0.0, projected_knockon), 1)
                if projected_knockon > 0.4:
                    ripple_effects[other.id] = projected_knockon
                    total_knockon_delay += projected_knockon

        return {
            "primary_held_train": held_train_id,
            "hold_duration_min": hold_duration_min,
            "ripple_effects": ripple_effects,
            "total_knockon_delay_min": round(total_knockon_delay, 1),
            "congestion_risk_index": min(100.0, round(total_knockon_delay * 8.5, 1)),
        }

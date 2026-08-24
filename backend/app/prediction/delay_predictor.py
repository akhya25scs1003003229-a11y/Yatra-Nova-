from typing import List, Dict, Any
from app.models.schema import Train, TrackSegment, Junction


class DelayRipplePredictor:
    """
    Lightweight feature-based predictive layer estimating secondary and tertiary
    cascading delay ripple effects when trains are held or primary delays occur.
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

        # Identify trains sharing routes downstream
        for other in trains:
            if other.id == held_train_id:
                continue

            # Shared track occupancy
            shared_tracks = set(held_train.route_nodes) & set(other.route_nodes)
            if shared_tracks:
                # Calculate interaction coefficient
                inter_factor = 0.35 if any(tracks.get(t) and tracks[t].type == "SINGLE" for t in shared_tracks) else 0.12
                projected_knockon = hold_duration_min * inter_factor * (1.0 / self.priority_weight.get(other.priority, 1.0))
                
                # If other train is lower priority than held train, impact is lower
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

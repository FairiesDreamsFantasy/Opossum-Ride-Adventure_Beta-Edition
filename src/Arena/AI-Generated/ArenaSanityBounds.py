"""Physical bounds sanitizer for procedurally generated AI arenas."""

from dataclasses import dataclass


@dataclass(frozen=True)
class ArenaPhysicsProfile:
    gravity_mps2: float
    friction_coeff: float
    wind_speed_mps: float
    reverb_decay_s: float

    def sanitized(self) -> "ArenaPhysicsProfile":
        return ArenaPhysicsProfile(
            gravity_mps2=min(25.0, max(1.6, self.gravity_mps2)),
            friction_coeff=min(1.4, max(0.08, self.friction_coeff)),
            wind_speed_mps=min(35.0, max(0.0, self.wind_speed_mps)),
            reverb_decay_s=min(6.0, max(0.05, self.reverb_decay_s)),
        )

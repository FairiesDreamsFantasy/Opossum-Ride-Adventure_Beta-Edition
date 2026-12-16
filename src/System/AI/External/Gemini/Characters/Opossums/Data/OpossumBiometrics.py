"""Opossum biometric invariants (Jills >= 60-84in, Jacks >= 36-58in)."""

from dataclasses import dataclass


@dataclass(frozen=True)
class OpossumDimensions:
    name: str
    sex: str
    shoulder_height_inches: float
    body_length_inches: float
    tail_length_inches: float

    def validate_physical_bounds(self) -> bool:
        if self.sex.lower() == "jill":
            return self.shoulder_height_inches >= 60.0 and self.body_length_inches >= 84.0
        if self.sex.lower() == "jack":
            return self.shoulder_height_inches >= 36.0 and self.body_length_inches >= 58.0
        return False

    @property
    def saddle_mount_clearance_m(self) -> float:
        return self.shoulder_height_inches * 0.0254

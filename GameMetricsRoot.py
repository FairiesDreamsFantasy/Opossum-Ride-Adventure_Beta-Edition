"""Root Python validator for biometrics, Sabine RT60 acoustics, and Froude gait."""

import math


def sabine_rt60_seconds(volume_m3: float, surface_area_m2: float, avg_alpha: float) -> float:
    v = max(1.0, volume_m3)
    s = max(1.0, surface_area_m2)
    a = min(0.99, max(0.01, avg_alpha))
    return (0.161 * v) / (s * a)


def quadruped_froude_number(speed_mps: float, hip_height_m: float, gravity_mps2: float = 9.80665) -> float:
    return (speed_mps * speed_mps) / (max(0.1, gravity_mps2) * max(0.05, hip_height_m))


def validate_root_opossum_floor(sex: str, shoulder_in: float, length_in: float) -> bool:
    if sex.lower() == "jill":
        return shoulder_in >= 60.0 and length_in >= 84.0
    if sex.lower() == "jack":
        return shoulder_in >= 36.0 and length_in >= 58.0
    return False

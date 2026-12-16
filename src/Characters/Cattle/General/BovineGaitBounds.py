"""Pasture cattle minimum turning radius & steady trot cadence."""

import math


def cattle_min_turn_radius_m(speed_mps: float, max_bank_angle_rad: float = 0.28) -> float:
    v = max(0.0, speed_mps)
    tan_phi = max(0.05, math.tan(max_bank_angle_rad))
    return (v * v) / (9.80665 * tan_phi)

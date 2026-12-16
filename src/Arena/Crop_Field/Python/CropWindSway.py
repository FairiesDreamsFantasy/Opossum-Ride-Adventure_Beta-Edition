"""Cantilever beam crop-stalk deflection & rustle amplitude from wind speed."""

import math


def stalk_deflection_angle_rad(wind_speed_mps: float, stalk_stiffness: float = 14.0) -> float:
    v = max(0.0, wind_speed_mps)
    k = max(0.5, stalk_stiffness)
    moment = 0.5 * 1.225 * (v * v)
    return min(math.pi * 0.42, math.atan(moment / k))


def crop_rustle_gain(wind_speed_mps: float) -> float:
    v = max(0.0, wind_speed_mps)
    return 1.0 - math.exp(-0.18 * v)

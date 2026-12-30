"""Orchard tree spacing and Vogel golden-angle phyllotaxis coordinates."""

import math
from typing import Tuple

GOLDEN_ANGLE_RAD = math.pi * (3.0 - math.sqrt(5.0))


def phyllotaxis_branch_point(index: int, radial_scale_m: float = 0.65) -> Tuple[float, float]:
    i = max(0, index)
    r = radial_scale_m * math.sqrt(i + 0.5)
    theta = i * GOLDEN_ANGLE_RAD
    return r * math.cos(theta), r * math.sin(theta)

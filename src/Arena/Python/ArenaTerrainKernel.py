"""
SPDX-License-Identifier: Apache-2.0
Opossum Ride Adventure - Procedural Terrain & Elevation Contour Modeler (Python)
"""

import math
from typing import List


def generate_elevation_profile(base_elevation_m: float, amplitude_m: float, length_m: float, step_m: float = 25.0) -> List[float]:
    if length_m <= 0.0 or step_m <= 0.0:
        return [round(base_elevation_m, 3)]
    samples = max(2, int(math.floor(length_m / step_m)) + 1)
    profile: List[float] = []
    for i in range(samples):
        t = i / (samples - 1)
        ridge = math.sin(t * math.pi * 2.0) * 0.6 + math.sin(t * math.pi * 5.0 + 0.7) * 0.25 + math.cos(t * math.pi * 9.0) * 0.15
        profile.append(round(base_elevation_m + amplitude_m * ridge, 3))
    return profile

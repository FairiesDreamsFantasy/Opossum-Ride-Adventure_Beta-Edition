"""
SPDX-License-Identifier: Apache-2.0
Opossum Ride Adventure - Biomechanical Froude Stride Trajectory Optimizer (Python)
"""

import math
from typing import List


def optimize_stride_path(mass_kg: float, velocity_ms: float, steps: int = 9) -> List[float]:
    safe_mass = max(1.0, mass_kg)
    safe_vel = max(0.0, velocity_ms)
    leg_len = max(0.25, 0.18 * (safe_mass ** (1.0 / 3.0)))
    froude = (safe_vel * safe_vel) / (9.81 * leg_len)
    duty_factor = max(0.28, min(0.85, 0.72 - 0.18 * min(2.0, froude)))
    count = max(3, steps)
    out: List[float] = []
    for i in range(count):
        phase = i / (count - 1)
        if phase <= duty_factor:
            val = (phase / duty_factor) * 0.5
        else:
            val = 0.5 + 0.5 * math.sin(((phase - duty_factor) / max(0.01, 1.0 - duty_factor)) * (math.pi * 0.5))
        out.append(round(max(0.0, min(1.0, val)), 4))
    return out

"""
SPDX-License-Identifier: Apache-2.0
Opossum Ride Adventure - Gemini Tea Party Harmonic Steep & Timing Calculator (Python)
"""


def compute_tea_steep_progress(elapsed_sec: float, target_sec: float, water_temp_c: float) -> float:
    safe_target = max(10.0, target_sec)
    temp_rate = max(0.4, min(1.5, water_temp_c / 85.0))
    return round(min(1.0, max(0.0, (elapsed_sec * temp_rate) / safe_target)), 4)

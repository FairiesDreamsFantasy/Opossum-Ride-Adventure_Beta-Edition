"""
SPDX-License-Identifier: Apache-2.0
Opossum Ride Adventure - Levels Pacing & Biome Difficulty Analyzer (Python)
"""


def compute_level_target_distance(level_id: int, world_id: int = 1) -> float:
    safe_lvl = max(0, level_id)
    safe_world = max(1, world_id)
    return round((1500.0 + safe_lvl * 300.0 + (safe_world - 1) * 450.0) * 0.7, 3)


def compute_obstacle_pacing_interval(target_distance: float, level_id: int) -> float:
    density = max(1.0, 4.0 + min(12.0, level_id * 0.45))
    return round(max(35.0, target_distance / (density * 3.0)), 3)

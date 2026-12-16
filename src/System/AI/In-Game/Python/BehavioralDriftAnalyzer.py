"""
SPDX-License-Identifier: Apache-2.0
Opossum Ride Adventure - In-Game AI Z-Score Behavioral Drift Analyzer (Python)
"""

import math


def check_behavioral_drift(entity_id: str, observed_deviation: float = 0.0, expected_std_dev: float = 1.0) -> float:
    safe_std = max(0.05, expected_std_dev)
    z_score = abs(observed_deviation) / safe_std
    stability = math.exp(-0.5 * z_score * z_score)
    entropy_hash = sum(ord(ch) * (idx + 1) for idx, ch in enumerate(entity_id)) % 50
    baseline = 0.995 + entropy_hash * 0.0001
    return round(max(0.0, min(1.0, stability * baseline)), 6)

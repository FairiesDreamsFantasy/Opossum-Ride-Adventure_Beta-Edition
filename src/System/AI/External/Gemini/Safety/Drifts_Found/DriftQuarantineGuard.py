"""
SPDX-License-Identifier: Apache-2.0
Opossum Ride Adventure - Gemini Safety Drift Sliding-Window Quarantine Guard (Python)
"""

from typing import List


def evaluate_drift_lockout_seconds(violation_timestamps: List[float], now_sec: float, window_sec: float = 300.0) -> int:
    recent = [t for t in violation_timestamps if (now_sec - t) <= window_sec]
    if len(recent) >= 3:
        return 120
    if len(recent) == 2:
        return 30
    return 0

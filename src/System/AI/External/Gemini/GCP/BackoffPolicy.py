"""
SPDX-License-Identifier: Apache-2.0
Opossum Ride Adventure - Gemini GCP Exponential Jitter Backoff Solver (Python)
"""


def compute_backoff_ms(attempt: int, base_ms: float = 1200.0, max_ms: float = 30000.0, jitter_ratio: float = 0.25) -> float:
    safe_attempt = max(0, min(12, attempt))
    raw = min(max_ms, base_ms * (2.0 ** safe_attempt))
    jitter = raw * max(0.0, min(0.5, jitter_ratio)) * 0.5
    return round(min(max_ms, raw + jitter), 2)

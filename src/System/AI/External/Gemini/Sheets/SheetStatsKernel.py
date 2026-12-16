"""
SPDX-License-Identifier: Apache-2.0
Opossum Ride Adventure - Gemini Sheets Statistical Variance & Linear Regression (Python)
"""

from typing import Sequence, Tuple


def linear_regression_slope_intercept(xs: Sequence[float], ys: Sequence[float]) -> Tuple[float, float]:
    n = min(len(xs), len(ys))
    if n < 2:
        return (0.0, float(ys[0]) if n == 1 else 0.0)
    mean_x = sum(xs[:n]) / n
    mean_y = sum(ys[:n]) / n
    num = sum((xs[i] - mean_x) * (ys[i] - mean_y) for i in range(n))
    den = sum((xs[i] - mean_x) ** 2 for i in range(n))
    slope = num / den if abs(den) > 1e-12 else 0.0
    intercept = mean_y - slope * mean_x
    return (round(slope, 6), round(intercept, 6))

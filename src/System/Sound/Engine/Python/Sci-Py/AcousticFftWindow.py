"""Hann and Blackman-Harris spectral analysis window generators."""

import math
from typing import List


def hann_window(n: int) -> List[float]:
    if n <= 1:
        return [1.0] * max(0, n)
    denom = float(n - 1)
    return [0.5 * (1.0 - math.cos((2.0 * math.pi * i) / denom)) for i in range(n)]


def blackman_harris_window(n: int) -> List[float]:
    if n <= 1:
        return [1.0] * max(0, n)
    a0, a1, a2, a3 = 0.35875, 0.48829, 0.14128, 0.01168
    denom = float(n - 1)
    out: List[float] = []
    for i in range(n):
        theta = (2.0 * math.pi * i) / denom
        w = a0 - a1 * math.cos(theta) + a2 * math.cos(2.0 * theta) - a3 * math.cos(3.0 * theta)
        out.append(w)
    return out

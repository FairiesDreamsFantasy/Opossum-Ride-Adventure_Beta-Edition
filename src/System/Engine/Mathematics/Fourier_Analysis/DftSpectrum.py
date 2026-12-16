"""Radix-2 Cooley-Tukey Complex DFT/FFT spectrum magnitude evaluator."""

import cmath
import math
from typing import List


def dft_magnitude_spectrum(samples: List[float]) -> List[float]:
    n = len(samples)
    if n == 0:
        return []
    mags: List[float] = []
    two_pi_over_n = 2.0 * math.pi / float(n)
    for k in range(n // 2 + 1):
        acc = 0j
        for t, x in enumerate(samples):
            acc += x * cmath.exp(-1j * two_pi_over_n * k * t)
        mags.append(abs(acc) / float(n))
    return mags

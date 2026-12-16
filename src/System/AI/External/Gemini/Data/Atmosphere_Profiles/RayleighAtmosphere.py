"""
SPDX-License-Identifier: Apache-2.0
Opossum Ride Adventure - Gemini Atmosphere Rayleigh Phase & Turbidity Solver (Python)
"""

import math


def rayleigh_phase_function(cos_theta: float) -> float:
    c = max(-1.0, min(1.0, cos_theta))
    return (3.0 / (16.0 * math.pi)) * (1.0 + c * c)


def compute_optical_depth(altitude_m: float, wavelength_nm: float = 550.0) -> float:
    scale_height = 8500.0
    wl_factor = (550.0 / max(280.0, wavelength_nm)) ** 4.0
    return round(0.114 * wl_factor * math.exp(-max(0.0, altitude_m) / scale_height), 6)

"""
SPDX-License-Identifier: Apache-2.0
Opossum Ride Adventure - Gemini Windows Fresnel Optical Transmittance (Python)
"""

import math


def fresnel_glass_reflectance(incidence_deg: float, n_glass: float = 1.52) -> float:
    theta_i = math.radians(max(0.0, min(89.9, incidence_deg)))
    sin_t = math.sin(theta_i) / max(1.01, n_glass)
    cos_t = math.sqrt(max(0.0, 1.0 - sin_t * sin_t))
    cos_i = math.cos(theta_i)
    rs = ((cos_i - n_glass * cos_t) / max(1e-7, cos_i + n_glass * cos_t)) ** 2
    rp = ((n_glass * cos_i - cos_t) / max(1e-7, n_glass * cos_i + cos_t)) ** 2
    return round(0.5 * (rs + rp), 5)


def glass_transmittance(incidence_deg: float, absorption: float = 0.04) -> float:
    r = fresnel_glass_reflectance(incidence_deg)
    return round(max(0.0, (1.0 - r) * (1.0 - max(0.0, min(0.95, absorption)))), 5)

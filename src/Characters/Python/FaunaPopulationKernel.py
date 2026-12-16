"""
SPDX-License-Identifier: Apache-2.0
Opossum Ride Adventure - Fauna Biometric Mass & Carrying Capacity Modeler (Python)
"""

import math
from typing import Tuple


SQ_METERS_PER_ACRE = 4046.8564224


def box_muller_sample(u1: float, u2: float) -> Tuple[float, float]:
    safe_u1 = max(1e-7, min(1.0, u1))
    r = math.sqrt(-2.0 * math.log(safe_u1))
    theta = 2.0 * math.pi * u2
    return r * math.cos(theta), r * math.sin(theta)


def evaluate_biometric_mass_kg(mean_kg: float, std_dev_kg: float, u1: float = 0.5, u2: float = 0.5) -> float:
    z0, _ = box_muller_sample(u1, u2)
    mass = mean_kg + z0 * max(0.0, std_dev_kg)
    return round(max(mean_kg * 0.5, mass), 2)


def compute_carrying_capacity(habitat_area_sq_meters: float, density_per_acre: float = 2.5) -> int:
    if habitat_area_sq_meters <= 0.0 or density_per_acre <= 0.0:
        return 1
    acres = habitat_area_sq_meters / SQ_METERS_PER_ACRE
    return max(1, math.floor(acres * density_per_acre))

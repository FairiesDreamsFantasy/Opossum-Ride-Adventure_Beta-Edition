"""Allometric biomechanics and heart/metabolic scaling in Python."""

import math


def allometric_stride_frequency_hz(body_mass_kg: float, gravity_mps2: float = 9.80665) -> float:
    m = max(0.05, body_mass_kg)
    # Empirical mammalian trot-gallop scaling f ~ m^(-0.14) scaled by sqrt(g/g0)
    g_ratio = max(0.1, gravity_mps2) / 9.80665
    return 3.2 * (m ** -0.14) * math.sqrt(g_ratio)


def basal_metabolic_watts(body_mass_kg: float) -> float:
    m = max(0.05, body_mass_kg)
    return 3.4 * (m ** 0.75)

"""Nocturnal owl leading-edge comb laminar wake acoustic suppression."""

import math


def leading_edge_noise_reduction_db(flight_speed_mps: float, comb_density_per_cm: float = 12.0) -> float:
    v = max(1.0, flight_speed_mps)
    rho_c = max(1.0, comb_density_per_cm)
    # Empirical broadband trailing-edge scattering attenuation (up to ~18 dB)
    return min(18.0, 4.2 * math.log1p(rho_c) * (1.0 - math.exp(-0.22 * v)))

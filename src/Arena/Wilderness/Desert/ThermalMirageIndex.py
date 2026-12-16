"""Optical ray bending from desert ground thermal refractive gradient."""


def thermal_mirage_curvature(surface_temp_c: float, air_temp_c: float, height_m: float = 0.8) -> float:
    delta_t = max(0.0, surface_temp_c - air_temp_c)
    h = max(0.1, height_m)
    # Approximate upward ray curvature rad/m proportional to dT/dz
    return 7.8e-5 * (delta_t / h)

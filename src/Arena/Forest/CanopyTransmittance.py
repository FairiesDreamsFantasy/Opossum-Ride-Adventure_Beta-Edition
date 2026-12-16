"""Beer-Lambert forest canopy leaf-area irradiance attenuation."""

import math


def canopy_light_transmittance(leaf_area_index: float, extinction_k: float = 0.52, sun_elevation_rad: float = 0.8) -> float:
    lai = max(0.0, leaf_area_index)
    k = max(0.05, extinction_k)
    sin_el = max(0.15, math.sin(sun_elevation_rad))
    return math.exp(-(k * lai) / sin_el)

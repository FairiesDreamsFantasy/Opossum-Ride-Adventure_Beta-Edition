"""Gold specular normal reflectance and subterranean lamp inverse-square falloff."""


def conductor_normal_reflectance(n: float, k: float) -> float:
    num = (n - 1.0) ** 2 + k * k
    den = (n + 1.0) ** 2 + k * k
    return num / max(1e-9, den)


def lamp_irradiance_lux(luminous_intensity_cd: float, distance_m: float) -> float:
    d = max(0.25, distance_m)
    return max(0.0, luminous_intensity_cd) / (d * d)

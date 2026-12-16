"""Moose antler sweep envelope & mounted monkey collision impulse."""


def moose_antler_sweep_width_m(shoulder_height_m: float) -> float:
    return max(0.8, shoulder_height_m * 0.92)


def moose_charge_impulse(body_mass_kg: float, rider_monkey_kg: float, speed_mps: float) -> float:
    return (max(50.0, body_mass_kg) + max(0.0, rider_monkey_kg)) * max(0.0, speed_mps)

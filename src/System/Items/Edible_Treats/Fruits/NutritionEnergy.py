"""Edible treat stamina replenishment and sugar-rush decay model."""

import math


def stamina_gain_from_treat(base_calories: float, freshness: float, fatigue_ratio: float) -> float:
    f = min(1.0, max(0.1, freshness))
    hunger = min(1.0, max(0.0, fatigue_ratio))
    return max(0.0, base_calories) * f * (0.5 + 0.5 * hunger)


def sugar_boost_multiplier(elapsed_s: float, peak_bonus: float = 0.25, half_life_s: float = 8.0) -> float:
    if elapsed_s < 0.0:
        return 1.0 + max(0.0, peak_bonus)
    lam = math.log(2.0) / max(0.5, half_life_s)
    return 1.0 + max(0.0, peak_bonus) * math.exp(-lam * elapsed_s)

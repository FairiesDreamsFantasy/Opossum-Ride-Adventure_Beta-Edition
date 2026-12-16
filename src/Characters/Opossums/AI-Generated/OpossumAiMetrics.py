"""AI-Generated opossum biometric clamp and feet-inches formatter."""

from typing import Tuple


def clamp_ai_opossum_inches(sex: str, shoulder_in: float, length_in: float) -> Tuple[float, float]:
    is_jill = sex.strip().lower() == "jill"
    min_sh = 60.0 if is_jill else 36.0
    min_len = 84.0 if is_jill else 58.0
    return max(min_sh, shoulder_in), max(min_len, length_in)

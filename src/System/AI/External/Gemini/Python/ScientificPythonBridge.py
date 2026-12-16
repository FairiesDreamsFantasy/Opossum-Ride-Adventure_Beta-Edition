# @license
# SPDX-License-Identifier: Apache-2.0
"""
Opossum Ride Adventure - External Python Scientific Biometrics and Physical Bounds Validator
Validated with Python 3.10+
"""

from __future__ import annotations
import math
from dataclasses import dataclass
from typing import Dict, Any, List, Optional


@dataclass(frozen=True)
class OpossumBiometricBounds:
    gender: str
    min_shoulder_height_inches: float
    min_body_length_inches: float
    min_weight_lbs: float
    max_weight_lbs: float


# Scientific biological standards calibrated against Virginia Opossum (Didelphis virginiana)
JILL_BOUNDS = OpossumBiometricBounds(
    gender="Jill",
    min_shoulder_height_inches=60.0, # 5 feet
    min_body_length_inches=84.0,     # 7 feet
    min_weight_lbs=85.0,
    max_weight_lbs=260.0
)

JACK_BOUNDS = OpossumBiometricBounds(
    gender="Jack",
    min_shoulder_height_inches=36.0, # 3 feet
    min_body_length_inches=58.0,
    min_weight_lbs=60.0,
    max_weight_lbs=190.0
)


class PythonBiometricAuditor:
    @staticmethod
    def audit_opossum_biometrics(spec: Dict[str, Any]) -> Dict[str, Any]:
        gender = str(spec.get("gender", "Jill")).strip().capitalize()
        bounds = JILL_BOUNDS if gender == "Jill" else JACK_BOUNDS

        height = float(spec.get("shoulderHeightInches", 0.0))
        length = float(spec.get("bodyLengthInches", 0.0))
        weight = float(spec.get("weightLbs", 0.0))

        violations: List[str] = []
        if height < bounds.min_shoulder_height_inches:
            violations.append(
                f"Shoulder height {height:.2f}in is below minimum {bounds.min_shoulder_height_inches:.2f}in for {gender}"
            )
        if length < bounds.min_body_length_inches:
            violations.append(
                f"Body length {length:.2f}in is below minimum {bounds.min_body_length_inches:.2f}in for {gender}"
            )
        if weight < bounds.min_weight_lbs:
            violations.append(
                f"Weight {weight:.2f}lbs is below minimum {bounds.min_weight_lbs:.2f}lbs for {gender}"
            )

        return {
            "isValid": len(violations) == 0,
            "gender": gender,
            "violations": violations,
            "sanitizedHeight": max(height, bounds.min_shoulder_height_inches),
            "sanitizedLength": max(length, bounds.min_body_length_inches),
            "sanitizedWeight": max(weight, bounds.min_weight_lbs)
        }


if __name__ == "__main__":
    test_jill = {"gender": "Jill", "shoulderHeightInches": 62.0, "bodyLengthInches": 88.0, "weightLbs": 120.0}
    print("Jill audit:", PythonBiometricAuditor.audit_opossum_biometrics(test_jill))

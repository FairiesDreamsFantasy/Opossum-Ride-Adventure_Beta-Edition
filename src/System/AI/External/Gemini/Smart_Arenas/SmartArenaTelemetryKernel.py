"""
SPDX-License-Identifier: Apache-2.0
Opossum Ride Adventure - Smart Arena Acoustic & Elevation Telemetry Validator (Python)
"""

from typing import Dict, Any


def validate_arena_telemetry(rt60_sec: float, helmholtz_hz: float, alpha: float, elevation_m: float) -> Dict[str, Any]:
    clamped_rt60 = max(0.15, min(5.0, rt60_sec))
    clamped_hz = max(30.0, min(280.0, helmholtz_hz))
    clamped_alpha = max(0.03, min(0.95, alpha))
    # Barometric ISA pressure (kPa) from elevation
    pressure_kpa = 101.325 * ((1.0 - 2.25577e-5 * max(-300.0, min(9000.0, elevation_m))) ** 5.25588)
    return {
        "rt60_sec": round(clamped_rt60, 4),
        "helmholtz_hz": round(clamped_hz, 3),
        "absorption_alpha": round(clamped_alpha, 4),
        "pressure_kpa": round(pressure_kpa, 3),
    }

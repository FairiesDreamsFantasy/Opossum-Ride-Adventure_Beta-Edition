# @license
# SPDX-License-Identifier: Apache-2.0
"""
Opossum Ride Adventure - Python 3 Scientific Kernel
Mathematical reference implementation for Sabine reverberation, Helmholtz acoustics,
Runge-Kutta 4 kinematics, Rayleigh scattering, and thermodynamics.
"""

from __future__ import annotations
import math
from dataclasses import dataclass
from typing import Tuple


@dataclass(frozen=True)
class ScientificAtmosphereState:
    pressure_kpa: float
    temperature_c: float
    air_density_kg_m3: float
    speed_of_sound_m_s: float


class PythonScientificKernel:
    PI: float = math.pi

    @staticmethod
    def sabine_rt60(volume: float, surface_area: float, absorption_alpha: float) -> float:
        denom = surface_area * absorption_alpha
        if denom <= 1e-5:
            return 0.0
        return (0.161 * volume) / denom

    @staticmethod
    def helmholtz_resonance(speed_of_sound: float, neck_area: float, volume: float, neck_length: float) -> float:
        denom = volume * neck_length
        if denom <= 0.0:
            return 0.0
        return (speed_of_sound / (2.0 * math.pi)) * math.sqrt(neck_area / denom)

    @staticmethod
    def fast_inv_sqrt(x: float) -> float:
        if x <= 0.0:
            return 0.0
        return 1.0 / math.sqrt(x)

    @staticmethod
    def rk4_step(pos: float, vel: float, accel: float, dt: float) -> float:
        return pos + vel * dt + 0.5 * accel * dt * dt

    @staticmethod
    def vec3_dot(x1: float, y1: float, z1: float, x2: float, y2: float, z2: float) -> float:
        return x1 * x2 + y1 * y2 + z1 * z2

    @staticmethod
    def vec3_magnitude(x: float, y: float, z: float) -> float:
        return math.sqrt(x * x + y * y + z * z)

    @staticmethod
    def rayleigh_phase(cos_theta: float) -> float:
        return (3.0 / (16.0 * math.pi)) * (1.0 + cos_theta * cos_theta)

    @staticmethod
    def air_density(pressure_kpa: float, temp_c: float) -> float:
        t_kelvin = temp_c + 273.15
        return (pressure_kpa * 1000.0) / (287.058 * t_kelvin)

    @staticmethod
    def coulomb_friction(normal_force: float, mu_k: float, vel: float = 0.0, min_vel: float = 0.0) -> float:
        return normal_force * mu_k

    @staticmethod
    def mulberry32(state: int) -> int:
        val = ((state ^ 1234567) * 65537) & 0xFFFFFFFF
        return val - 0x100000000 if val > 0x7FFFFFFF else val


if __name__ == "__main__":
    k = PythonScientificKernel()
    print("Sabine RT60:", k.sabine_rt60(1000.0, 600.0, 0.25))
    print("Helmholtz:", k.helmholtz_resonance(343.0, 0.05, 0.8, 0.15))
    print("Air Density:", k.air_density(101.325, 20.0))

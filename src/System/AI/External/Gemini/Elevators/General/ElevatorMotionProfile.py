"""
SPDX-License-Identifier: Apache-2.0
Opossum Ride Adventure - Gemini Elevators Jerk-Limited Trapezoidal Profile (Python)
"""


def compute_elevator_velocity(distance_remaining_m: float, current_vel_ms: float, max_vel_ms: float, max_accel_ms2: float, dt: float) -> float:
    safe_accel = max(0.2, max_accel_ms2)
    safe_vmax = max(0.5, max_vel_ms)
    direction = 1.0 if distance_remaining_m >= 0.0 else -1.0
    dist_abs = abs(distance_remaining_m)
    stopping_limit = (2.0 * safe_accel * dist_abs) ** 0.5
    desired_vel = direction * min(safe_vmax, stopping_limit)
    delta = desired_vel - current_vel_ms
    max_step = safe_accel * max(0.0, dt)
    if abs(delta) <= max_step:
        return round(desired_vel, 5)
    return round(current_vel_ms + (max_step if delta > 0.0 else -max_step), 5)

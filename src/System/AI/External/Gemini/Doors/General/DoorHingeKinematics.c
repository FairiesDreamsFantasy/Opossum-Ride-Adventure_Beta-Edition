/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 *
 * Opossum Ride Adventure - Gemini Doors Critically Damped Swing ODE (ISO C)
 */

void gemini_door_step_damped(double *angle_rad, double *omega_rad_s, double target_rad, double stiffness, double dt) {
    if (!angle_rad || !omega_rad_s || dt <= 0.0) return;
    double k = stiffness > 0.5 ? stiffness : 18.0;
    double c = 2.0 * 1.0 * (k > 0.0 ? 4.2426 : 1.0); /* Critical damping near sqrt(k) */
    double error = target_rad - *angle_rad;
    double accel = k * error - c * (*omega_rad_s);
    *omega_rad_s += accel * dt;
    *angle_rad += (*omega_rad_s) * dt;
}

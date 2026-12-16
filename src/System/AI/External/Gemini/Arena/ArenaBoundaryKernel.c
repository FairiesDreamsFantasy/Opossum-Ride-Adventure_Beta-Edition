/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 *
 * Opossum Ride Adventure - Gemini Arena Boundary & Aerodynamic Drag Implementation (ISO C)
 */

#include "ArenaBoundaryKernel.h"

double gemini_arena_clamp_lane_x(double x, double half_width) {
    double hw = half_width > 0.5 ? half_width : 0.5;
    if (x < -hw) return -hw;
    if (x > hw) return hw;
    return x;
}

double gemini_arena_aerodynamic_drag(double air_density, double speed_ms, double drag_area_cd_a) {
    double rho = air_density > 0.1 ? air_density : 1.225;
    double cda = drag_area_cd_a > 0.01 ? drag_area_cd_a : 0.45;
    double v = speed_ms < 0.0 ? -speed_ms : speed_ms;
    return 0.5 * rho * v * v * cda;
}

double gemini_arena_effective_traction(double mu_base, double moisture_factor) {
    double safe_mu = mu_base < 0.05 ? 0.05 : (mu_base > 1.5 ? 1.5 : mu_base);
    double m = moisture_factor < 0.0 ? 0.0 : (moisture_factor > 1.0 ? 1.0 : moisture_factor);
    return safe_mu * (1.0 - 0.38 * m);
}

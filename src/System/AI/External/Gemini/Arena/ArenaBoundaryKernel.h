/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 *
 * Opossum Ride Adventure - Gemini Arena Boundary & Aerodynamic Drag Kernel (ISO C)
 */

#ifndef GEMINI_ARENA_BOUNDARY_KERNEL_H
#define GEMINI_ARENA_BOUNDARY_KERNEL_H

#ifdef __cplusplus
extern "C" {
#endif

double gemini_arena_clamp_lane_x(double x, double half_width);
double gemini_arena_aerodynamic_drag(double air_density, double speed_ms, double drag_area_cd_a);
double gemini_arena_effective_traction(double mu_base, double moisture_factor);

#ifdef __cplusplus
}
#endif

#endif

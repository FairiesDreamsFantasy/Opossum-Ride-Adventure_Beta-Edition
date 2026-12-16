/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 * 
 * Opossum Ride Adventure - Native C Scientific Kernel Header
 * Standard ISO C99/C11 Specification
 */

#ifndef OPOSSUM_WASM_KERNEL_H
#define OPOSSUM_WASM_KERNEL_H

#include <stdint.h>
#include <math.h>

#ifdef __cplusplus
extern "C" {
#endif

float gemini_c_sabine_rt60(float volume, float surface_area, float absorption_alpha);
float gemini_c_helmholtz_resonance(float speed_of_sound, float neck_area, float volume, float neck_length);
float gemini_c_fast_inv_sqrt(float x);
float gemini_c_rk4_step(float pos, float vel, float accel, float dt);
float gemini_c_vec3_dot(float x1, float y1, float z1, float x2, float y2, float z2);
float gemini_c_vec3_magnitude(float x, float y, float z);
float gemini_c_rayleigh_phase(float cos_theta);
float gemini_c_air_density(float pressure_kpa, float temp_c);
float gemini_c_coulomb_friction(float normal_force, float mu_k, float vel, float min_vel);
int32_t gemini_c_mulberry32(int32_t state);

#ifdef __cplusplus
}
#endif

#endif /* OPOSSUM_WASM_KERNEL_H */

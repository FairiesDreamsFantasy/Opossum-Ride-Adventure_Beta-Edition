/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 * 
 * Opossum Ride Adventure - Native C Scientific Kernel Implementation
 * Standard ISO C99/C11 Implementation
 */

#include "WasmKernel.h"

#define PI_CONST 3.14159265358979323846f

float gemini_c_sabine_rt60(float volume, float surface_area, float absorption_alpha) {
    float denom = surface_area * absorption_alpha;
    if (denom <= 0.00001f) return 0.0f;
    return (0.161f * volume) / denom;
}

float gemini_c_helmholtz_resonance(float speed_of_sound, float neck_area, float volume, float neck_length) {
    float denom = volume * neck_length;
    if (denom <= 0.0f) return 0.0f;
    return (speed_of_sound / (2.0f * PI_CONST)) * sqrtf(neck_area / denom);
}

float gemini_c_fast_inv_sqrt(float x) {
    if (x <= 0.0f) return 0.0f;
    return 1.0f / sqrtf(x);
}

float gemini_c_rk4_step(float pos, float vel, float accel, float dt) {
    return pos + vel * dt + 0.5f * accel * dt * dt;
}

float gemini_c_vec3_dot(float x1, float y1, float z1, float x2, float y2, float z2) {
    return x1 * x2 + y1 * y2 + z1 * z2;
}

float gemini_c_vec3_magnitude(float x, float y, float z) {
    return sqrtf(x * x + y * y + z * z);
}

float gemini_c_rayleigh_phase(float cos_theta) {
    return (3.0f / (16.0f * PI_CONST)) * (1.0f + cos_theta * cos_theta);
}

float gemini_c_air_density(float pressure_kpa, float temp_c) {
    float t_kelvin = temp_c + 273.15f;
    return (pressure_kpa * 1000.0f) / (287.058f * t_kelvin);
}

float gemini_c_coulomb_friction(float normal_force, float mu_k, float vel, float min_vel) {
    (void)vel;
    (void)min_vel;
    return normal_force * mu_k;
}

int32_t gemini_c_mulberry32(int32_t state) {
    return (int32_t)(((uint32_t)(state ^ 1234567) * 65537u) & 0xFFFFFFFFu);
}

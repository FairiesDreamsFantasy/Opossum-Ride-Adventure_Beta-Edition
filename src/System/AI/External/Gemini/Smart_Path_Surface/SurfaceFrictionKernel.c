/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 * 
 * Opossum Ride Adventure - C Surface Friction & Stribeck Curve Implementation
 * Standard ISO C99/C11 Implementation
 */

#include "SurfaceFrictionKernel.h"
#include <math.h>

float gemini_c_stribeck_friction(const SurfacePhysicsProfile_t *p, float normal_force, float relative_velocity) {
    if (!p || normal_force <= 0.0f) return 0.0f;

    float v = fabsf(relative_velocity);
    float v_s = p->stribeck_velocity_v_s > 0.0001f ? p->stribeck_velocity_v_s : 0.1f;

    // Classical Stribeck friction model:
    // F_friction = sgn(v) * (F_c + (F_s - F_c) * exp(-(v/v_s)^2) + f_v * v)
    float delta_mu = p->static_friction_mu_s - p->kinetic_friction_mu_k;
    float stribeck_decay = expf(-powf(v / v_s, 2.0f));

    float effective_mu = p->kinetic_friction_mu_k + delta_mu * stribeck_decay;
    float friction_force = effective_mu * normal_force + p->viscous_friction_coeff * v;

    return relative_velocity >= 0.0f ? friction_force : -friction_force;
}

/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 * 
 * Opossum Ride Adventure - C Surface Friction & Stribeck Curve Header
 * Standard ISO C99/C11 Specification
 */

#ifndef OPOSSUM_SURFACE_FRICTION_KERNEL_H
#define OPOSSUM_SURFACE_FRICTION_KERNEL_H

#include <stdint.h>

#ifdef __cplusplus
extern "C" {
#endif

typedef struct {
    float static_friction_mu_s;
    float kinetic_friction_mu_k;
    float stribeck_velocity_v_s;
    float viscous_friction_coeff;
    float acoustic_absorption_alpha;
} SurfacePhysicsProfile_t;

float gemini_c_stribeck_friction(const SurfacePhysicsProfile_t *p, float normal_force, float relative_velocity);

#ifdef __cplusplus
}
#endif

#endif /* OPOSSUM_SURFACE_FRICTION_KERNEL_H */

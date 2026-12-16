/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 * 
 * Opossum Ride Adventure - C Physics Solver Kernel Header
 * Standard ISO C99/C11 Specification
 */

#ifndef OPOSSUM_PHYSICS_SOLVER_KERNEL_H
#define OPOSSUM_PHYSICS_SOLVER_KERNEL_H

#include <stdint.h>
#include <stdbool.h>

#ifdef __cplusplus
extern "C" {
#endif

typedef struct {
    float min_x, min_y, min_z;
    float max_x, max_y, max_z;
} AABB3D_t;

typedef struct {
    float x, y, z;
    float vx, vy, vz;
    float mass;
} RigidBodyParticle_t;

bool gemini_c_aabb_intersects(const AABB3D_t *a, const AABB3D_t *b);
void gemini_c_rk4_integrate(RigidBodyParticle_t *body, float fx, float fy, float fz, float dt);
float gemini_c_restitution_impulse(float v_rel, float e, float inv_m1, float inv_m2);

#ifdef __cplusplus
}
#endif

#endif /* OPOSSUM_PHYSICS_SOLVER_KERNEL_H */

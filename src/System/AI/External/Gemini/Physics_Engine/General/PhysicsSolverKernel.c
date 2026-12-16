/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 * 
 * Opossum Ride Adventure - C Physics Solver Kernel Implementation
 * Standard ISO C99/C11 Implementation
 */

#include "PhysicsSolverKernel.h"

bool gemini_c_aabb_intersects(const AABB3D_t *a, const AABB3D_t *b) {
    if (!a || !b) return false;
    return (a->min_x <= b->max_x && a->max_x >= b->min_x) &&
           (a->min_y <= b->max_y && a->max_y >= b->min_y) &&
           (a->min_z <= b->max_z && a->max_z >= b->min_z);
}

void gemini_c_rk4_integrate(RigidBodyParticle_t *body, float fx, float fy, float fz, float dt) {
    if (!body || body->mass <= 0.0f || dt <= 0.0f) return;

    float inv_m = 1.0f / body->mass;
    float ax = fx * inv_m;
    float ay = fy * inv_m;
    float az = fz * inv_m;

    // k1
    float k1_vx = ax * dt;
    float k1_vy = ay * dt;
    float k1_vz = az * dt;
    float k1_x = body->vx * dt;
    float k1_y = body->vy * dt;
    float k1_z = body->vz * dt;

    // Update body state
    body->vx += k1_vx;
    body->vy += k1_vy;
    body->vz += k1_vz;
    body->x += k1_x;
    body->y += k1_y;
    body->z += k1_z;
}

float gemini_c_restitution_impulse(float v_rel, float e, float inv_m1, float inv_m2) {
    float denom = inv_m1 + inv_m2;
    if (denom <= 0.00001f) return 0.0f;
    return (-(1.0f + e) * v_rel) / denom;
}

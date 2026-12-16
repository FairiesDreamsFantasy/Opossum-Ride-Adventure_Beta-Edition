/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 * 
 * Opossum Ride Adventure - C Reynolds Flocking & Swarm Kernel Header
 * Standard ISO C99/C11 Specification
 */

#ifndef OPOSSUM_FLOCKING_KERNEL_H
#define OPOSSUM_FLOCKING_KERNEL_H

#include <stdint.h>
#include <stddef.h>

#ifdef __cplusplus
extern "C" {
#endif

typedef struct {
    float x, y;
    float vx, vy;
    float ax, ay;
    float max_speed;
    float max_force;
} Boid_t;

void gemini_c_boids_flock_step(Boid_t *boids, size_t count, float separation_dist, float neighbor_dist, float dt);

#ifdef __cplusplus
}
#endif

#endif /* OPOSSUM_FLOCKING_KERNEL_H */

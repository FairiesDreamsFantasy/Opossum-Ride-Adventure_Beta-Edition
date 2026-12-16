/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 * 
 * Opossum Ride Adventure - C VFX Particle & Tone Mapping Kernel Header
 * Standard ISO C99/C11 Specification
 */

#ifndef OPOSSUM_PARTICLE_ADVECTION_KERNEL_H
#define OPOSSUM_PARTICLE_ADVECTION_KERNEL_H

#include <stdint.h>
#include <stddef.h>

#ifdef __cplusplus
extern "C" {
#endif

typedef struct {
    float x, y, z;
    float vx, vy, vz;
    float life;
    float max_life;
} Particle_t;

void gemini_c_reinhard_tonemap(float *r, float *g, float *b, float exposure);
void gemini_c_advect_particles(Particle_t *particles, size_t count, float wind_x, float wind_y, float wind_z, float dt);

#ifdef __cplusplus
}
#endif

#endif /* OPOSSUM_PARTICLE_ADVECTION_KERNEL_H */

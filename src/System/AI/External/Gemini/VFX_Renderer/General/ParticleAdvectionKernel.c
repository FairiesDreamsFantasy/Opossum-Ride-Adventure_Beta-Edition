/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 * 
 * Opossum Ride Adventure - C VFX Particle & Tone Mapping Kernel Implementation
 * Standard ISO C99/C11 Implementation
 */

#include "ParticleAdvectionKernel.h"

void gemini_c_reinhard_tonemap(float *r, float *g, float *b, float exposure) {
    if (!r || !g || !b) return;

    float exp_r = *r * exposure;
    float exp_g = *g * exposure;
    float exp_b = *b * exposure;

    // Extended Reinhard tone-mapping
    *r = exp_r / (1.0f + exp_r);
    *g = exp_g / (1.0f + exp_g);
    *b = exp_b / (1.0f + exp_b);
}

void gemini_c_advect_particles(Particle_t *particles, size_t count, float wind_x, float wind_y, float wind_z, float dt) {
    if (!particles || count == 0 || dt <= 0.0f) return;

    for (size_t i = 0; i < count; i++) {
        if (particles[i].life <= 0.0f) continue;

        // Apply wind advection drag
        particles[i].vx += (wind_x - particles[i].vx) * 0.15f * dt;
        particles[i].vy += (wind_y - particles[i].vy) * 0.15f * dt;
        particles[i].vz += (wind_z - particles[i].vz) * 0.15f * dt;

        particles[i].x += particles[i].vx * dt;
        particles[i].y += particles[i].vy * dt;
        particles[i].z += particles[i].vz * dt;

        particles[i].life -= dt;
    }
}

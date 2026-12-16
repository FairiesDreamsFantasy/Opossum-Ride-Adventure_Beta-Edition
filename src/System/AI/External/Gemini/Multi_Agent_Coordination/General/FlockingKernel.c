/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 * 
 * Opossum Ride Adventure - C Reynolds Flocking & Swarm Kernel Implementation
 * Standard ISO C99/C11 Implementation
 */

#include "FlockingKernel.h"
#include <math.h>

void gemini_c_boids_flock_step(Boid_t *boids, size_t count, float separation_dist, float neighbor_dist, float dt) {
    if (!boids || count == 0 || dt <= 0.0f) return;

    float sep_dist_sq = separation_dist * separation_dist;
    float neigh_dist_sq = neighbor_dist * neighbor_dist;

    for (size_t i = 0; i < count; i++) {
        float sep_x = 0.0f, sep_y = 0.0f;
        float ali_x = 0.0f, ali_y = 0.0f;
        float coh_x = 0.0f, coh_y = 0.0f;
        uint32_t sep_count = 0;
        uint32_t neigh_count = 0;

        for (size_t j = 0; j < count; j++) {
            if (i == j) continue;

            float dx = boids[i].x - boids[j].x;
            float dy = boids[i].y - boids[j].y;
            float d_sq = dx * dx + dy * dy;

            if (d_sq > 0.0f && d_sq < sep_dist_sq) {
                float d = sqrtf(d_sq);
                sep_x += dx / d;
                sep_y += dy / d;
                sep_count++;
            }

            if (d_sq > 0.0f && d_sq < neigh_dist_sq) {
                ali_x += boids[j].vx;
                ali_y += boids[j].vy;
                coh_x += boids[j].x;
                coh_y += boids[j].y;
                neigh_count++;
            }
        }

        if (sep_count > 0) {
            sep_x /= (float)sep_count;
            sep_y /= (float)sep_count;
        }

        if (neigh_count > 0) {
            ali_x = (ali_x / (float)neigh_count) - boids[i].vx;
            ali_y = (ali_y / (float)neigh_count) - boids[i].vy;

            coh_x = (coh_x / (float)neigh_count) - boids[i].x;
            coh_y = (coh_y / (float)neigh_count) - boids[i].y;
        }

        boids[i].ax += sep_x * 1.5f + ali_x * 1.0f + coh_x * 0.8f;
        boids[i].ay += sep_y * 1.5f + ali_y * 1.0f + coh_y * 0.8f;

        boids[i].vx += boids[i].ax * dt;
        boids[i].vy += boids[i].ay * dt;

        float speed = sqrtf(boids[i].vx * boids[i].vx + boids[i].vy * boids[i].vy);
        if (speed > boids[i].max_speed && speed > 0.0f) {
            boids[i].vx = (boids[i].vx / speed) * boids[i].max_speed;
            boids[i].vy = (boids[i].vy / speed) * boids[i].max_speed;
        }

        boids[i].x += boids[i].vx * dt;
        boids[i].y += boids[i].vy * dt;

        boids[i].ax = 0.0f;
        boids[i].ay = 0.0f;
    }
}

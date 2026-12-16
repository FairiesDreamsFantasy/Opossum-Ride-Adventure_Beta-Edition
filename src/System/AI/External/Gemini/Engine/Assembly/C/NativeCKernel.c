/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 * 
 * Opossum Ride Adventure - C Low-Level Memory & Kinematics Implementation
 * Standard ISO C99/C11 Implementation
 */

#include "NativeCKernel.h"

static uint8_t *s_arena_buffer = NULL;
static size_t s_arena_capacity = 0;
static size_t s_arena_offset = 0;

void gemini_c_arena_allocator_init(uint8_t *buffer, size_t capacity) {
    s_arena_buffer = buffer;
    s_arena_capacity = capacity;
    s_arena_offset = 0;
}

void* gemini_c_arena_alloc(size_t size) {
    if (!s_arena_buffer) return NULL;
    // 8-byte alignment
    size_t aligned_size = (size + 7) & ~((size_t)7);
    if (s_arena_offset + aligned_size > s_arena_capacity) {
        return NULL; // Out of memory
    }
    void *ptr = (void*)(s_arena_buffer + s_arena_offset);
    s_arena_offset += aligned_size;
    return ptr;
}

void gemini_c_arena_reset(void) {
    s_arena_offset = 0;
}

GeminiVec3_t gemini_c_vec3_add(GeminiVec3_t a, GeminiVec3_t b) {
    GeminiVec3_t r = { a.x + b.x, a.y + b.y, a.z + b.z };
    return r;
}

GeminiVec3_t gemini_c_vec3_scale(GeminiVec3_t v, float scalar) {
    GeminiVec3_t r = { v.x * scalar, v.y * scalar, v.z * scalar };
    return r;
}

float gemini_c_vec3_dot(GeminiVec3_t a, GeminiVec3_t b) {
    return a.x * b.x + a.y * b.y + a.z * b.z;
}

GeminiVec3_t gemini_c_vec3_cross(GeminiVec3_t a, GeminiVec3_t b) {
    GeminiVec3_t r = {
        a.y * b.z - a.z * b.y,
        a.z * b.x - a.x * b.z,
        a.x * b.y - a.y * b.x
    };
    return r;
}

void gemini_c_integrate_kinematics(GeminiKinematics_t *state, float force, float drag_coeff, float delta_time) {
    if (!state || state->mass_kg <= 0.0f || delta_time <= 0.0f) return;

    // Aerodynamic drag force: F_drag = -drag_coeff * velocity * |velocity|
    float drag_force = -drag_coeff * state->velocity * (state->velocity >= 0.0f ? state->velocity : -state->velocity);
    float net_force = force + drag_force;
    state->acceleration = net_force / state->mass_kg;

    // Semi-implicit Euler integration
    state->velocity += state->acceleration * delta_time;
    state->position += state->velocity * delta_time;
}

/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 * 
 * Opossum Ride Adventure - C Low-Level Memory & Kinematics Header
 * Standard ISO C99/C11 Specification
 */

#ifndef OPOSSUM_NATIVE_C_KERNEL_H
#define OPOSSUM_NATIVE_C_KERNEL_H

#include <stdint.h>
#include <stddef.h>

#ifdef __cplusplus
extern "C" {
#endif

typedef struct {
    float x;
    float y;
    float z;
} GeminiVec3_t;

typedef struct {
    float position;
    float velocity;
    float acceleration;
    float mass_kg;
} GeminiKinematics_t;

void gemini_c_arena_allocator_init(uint8_t *buffer, size_t capacity);
void* gemini_c_arena_alloc(size_t size);
void gemini_c_arena_reset(void);

GeminiVec3_t gemini_c_vec3_add(GeminiVec3_t a, GeminiVec3_t b);
GeminiVec3_t gemini_c_vec3_scale(GeminiVec3_t v, float scalar);
float gemini_c_vec3_dot(GeminiVec3_t a, GeminiVec3_t b);
GeminiVec3_t gemini_c_vec3_cross(GeminiVec3_t a, GeminiVec3_t b);

void gemini_c_integrate_kinematics(GeminiKinematics_t *state, float force, float drag_coeff, float delta_time);

#ifdef __cplusplus
}
#endif

#endif /* OPOSSUM_NATIVE_C_KERNEL_H */

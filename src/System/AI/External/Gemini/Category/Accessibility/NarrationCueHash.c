/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 *
 * Opossum Ride Adventure - Gemini Category Accessibility Narration Buffer (ISO C)
 */

#include <stddef.h>
#include <stdint.h>

uint32_t gemini_accessibility_cue_hash(const char *msg, size_t len) {
    uint32_t h = 2166136261u;
    if (!msg) return h;
    for (size_t i = 0; i < len; i++) {
        h ^= (uint8_t)msg[i];
        h *= 16777619u;
    }
    return h;
}

/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 *
 * Opossum Ride Adventure - Deterministic Boot Phase Checksum Implementation (ISO C)
 */

#include "BootDependencyKernel.h"

uint32_t boot_fnv1a_checksum(const char *data, size_t len) {
    uint32_t hash = 2166136261u;
    if (!data) return hash;
    for (size_t i = 0; i < len; i++) {
        hash ^= (uint8_t)data[i];
        hash *= 16777619u;
    }
    return hash;
}

int boot_validate_phase_order(const int *phases, size_t count) {
    if (!phases || count == 0) return 0;
    for (size_t i = 1; i < count; i++) {
        if (phases[i] <= phases[i - 1]) {
            return 0;
        }
    }
    return 1;
}

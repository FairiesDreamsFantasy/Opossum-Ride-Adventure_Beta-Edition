/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 * 
 * Opossum Ride Adventure - C Virtual Hardware Scheduler & Cache Simulator Header
 * Standard ISO C99/C11 Specification
 */

#ifndef OPOSSUM_VIRTUAL_HARDWARE_KERNEL_H
#define OPOSSUM_VIRTUAL_HARDWARE_KERNEL_H

#include <stdint.h>
#include <stddef.h>

#ifdef __cplusplus
extern "C" {
#endif

typedef struct {
    uint32_t core_count;
    float clock_ghz;
    uint32_t l3_cache_mb;
} VirtualCpuState_t;

float gemini_c_simulate_cpu_cycles(const VirtualCpuState_t *cpu, uint64_t instruction_count, float cache_hit_rate);

#ifdef __cplusplus
}
#endif

#endif /* OPOSSUM_VIRTUAL_HARDWARE_KERNEL_H */

/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 * 
 * Opossum Ride Adventure - C Virtual Hardware Scheduler & Cache Simulator Implementation
 * Standard ISO C99/C11 Implementation
 */

#include "VirtualHardwareKernel.h"

float gemini_c_simulate_cpu_cycles(const VirtualCpuState_t *cpu, uint64_t instruction_count, float cache_hit_rate) {
    if (!cpu || cpu->core_count == 0 || cpu->clock_ghz <= 0.0f) return 0.0f;

    // Cycles per instruction (CPI) with cache penalty
    float hit_rate = cache_hit_rate > 1.0f ? 1.0f : (cache_hit_rate < 0.0f ? 0.0f : cache_hit_rate);
    float miss_rate = 1.0f - hit_rate;
    float avg_cpi = 1.0f + miss_rate * 50.0f; // 50 cycle memory penalty on miss

    double total_cycles = (double)instruction_count * (double)avg_cpi;
    double cycles_per_sec = (double)cpu->core_count * (double)cpu->clock_ghz * 1e9;

    double time_sec = total_cycles / cycles_per_sec;
    return (float)(time_sec * 1000.0); // Return milliseconds
}

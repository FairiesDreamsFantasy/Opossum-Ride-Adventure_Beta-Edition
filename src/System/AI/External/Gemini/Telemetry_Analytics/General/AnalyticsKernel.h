/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 * 
 * Opossum Ride Adventure - C Telemetry Analytics DSP & Metrics Header
 * Standard ISO C99/C11 Specification
 */

#ifndef OPOSSUM_ANALYTICS_KERNEL_H
#define OPOSSUM_ANALYTICS_KERNEL_H

#include <stdint.h>
#include <stddef.h>

#ifdef __cplusplus
extern "C" {
#endif

float gemini_c_exponential_moving_avg(float current_val, float prev_ema, float alpha);
void gemini_c_compute_statistics(const float *data, size_t count, float *mean_out, float *std_dev_out, float *min_out, float *max_out);

#ifdef __cplusplus
}
#endif

#endif /* OPOSSUM_ANALYTICS_KERNEL_H */

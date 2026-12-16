/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 * 
 * Opossum Ride Adventure - C Telemetry Analytics DSP & Metrics Implementation
 * Standard ISO C99/C11 Implementation
 */

#include "AnalyticsKernel.h"
#include <math.h>

float gemini_c_exponential_moving_avg(float current_val, float prev_ema, float alpha) {
    if (alpha <= 0.0f) return prev_ema;
    if (alpha >= 1.0f) return current_val;
    return alpha * current_val + (1.0f - alpha) * prev_ema;
}

void gemini_c_compute_statistics(const float *data, size_t count, float *mean_out, float *std_dev_out, float *min_out, float *max_out) {
    if (!data || count == 0) {
        if (mean_out) *mean_out = 0.0f;
        if (std_dev_out) *std_dev_out = 0.0f;
        if (min_out) *min_out = 0.0f;
        if (max_out) *max_out = 0.0f;
        return;
    }

    float sum = 0.0f;
    float min_val = data[0];
    float max_val = data[0];

    for (size_t i = 0; i < count; i++) {
        sum += data[i];
        if (data[i] < min_val) min_val = data[i];
        if (data[i] > max_val) max_val = data[i];
    }

    float mean = sum / (float)count;
    float var_sum = 0.0f;
    for (size_t i = 0; i < count; i++) {
        float diff = data[i] - mean;
        var_sum += diff * diff;
    }

    float std_dev = count > 1 ? sqrtf(var_sum / (float)(count - 1)) : 0.0f;

    if (mean_out) *mean_out = mean;
    if (std_dev_out) *std_dev_out = std_dev;
    if (min_out) *min_out = min_val;
    if (max_out) *max_out = max_val;
}

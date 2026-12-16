/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 * 
 * Opossum Ride Adventure - C Audio Acoustic DSP Filter Header
 * Standard ISO C99/C11 Specification
 */

#ifndef OPOSSUM_ACOUSTIC_KERNEL_H
#define OPOSSUM_ACOUSTIC_KERNEL_H

#include <stdint.h>
#include <stddef.h>

#ifdef __cplusplus
extern "C" {
#endif

typedef struct {
    float x1, x2;
    float y1, y2;
    float b0, b1, b2;
    float a1, a2;
} BiquadFilter_t;

void gemini_c_biquad_bandpass(BiquadFilter_t *f, float center_freq, float q, float sample_rate);
float gemini_c_biquad_process(BiquadFilter_t *f, float sample);

void gemini_c_generate_wind_noise(float *output, size_t num_samples, float wind_speed, float sample_rate);

#ifdef __cplusplus
}
#endif

#endif /* OPOSSUM_ACOUSTIC_KERNEL_H */

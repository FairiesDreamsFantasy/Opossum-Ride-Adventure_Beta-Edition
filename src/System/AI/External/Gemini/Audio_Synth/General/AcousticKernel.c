/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 * 
 * Opossum Ride Adventure - C Audio Acoustic DSP Filter Implementation
 * Standard ISO C99/C11 Implementation
 */

#include "AcousticKernel.h"
#include <math.h>

#define PI_CONST 3.14159265358979323846f

void gemini_c_biquad_bandpass(BiquadFilter_t *f, float center_freq, float q, float sample_rate) {
    if (!f || sample_rate <= 0.0f || q <= 0.0f) return;

    float omega = 2.0f * PI_CONST * (center_freq / sample_rate);
    float alpha = sinf(omega) / (2.0f * q);

    float a0 = 1.0f + alpha;
    f->b0 = (alpha) / a0;
    f->b1 = 0.0f;
    f->b2 = (-alpha) / a0;
    f->a1 = (-2.0f * cosf(omega)) / a0;
    f->a2 = (1.0f - alpha) / a0;

    f->x1 = f->x2 = 0.0f;
    f->y1 = f->y2 = 0.0f;
}

float gemini_c_biquad_process(BiquadFilter_t *f, float sample) {
    if (!f) return sample;

    float out = f->b0 * sample + f->b1 * f->x1 + f->b2 * f->x2 - f->a1 * f->y1 - f->a2 * f->y2;
    f->x2 = f->x1;
    f->x1 = sample;
    f->y2 = f->y1;
    f->y1 = out;

    return out;
}

void gemini_c_generate_wind_noise(float *output, size_t num_samples, float wind_speed, float sample_rate) {
    if (!output || num_samples == 0) return;
    (void)sample_rate;

    float b0 = 0.0f, b1 = 0.0f, b2 = 0.0f;
    uint32_t seed = 987654321u;
    float gain = (wind_speed > 0.0f ? wind_speed : 1.0f) * 0.02f;

    for (size_t i = 0; i < num_samples; i++) {
        // Linear congruential generator for white noise
        seed = seed * 1664525u + 1013904223u;
        float white = ((float)(seed & 0xFFFF) / 32768.0f) - 1.0f;

        // Pink noise approximation (Paul Kellet's filter)
        b0 = 0.99886f * b0 + white * 0.0555179f;
        b1 = 0.99332f * b1 + white * 0.0750759f;
        b2 = 0.96900f * b2 + white * 0.1538520f;
        float pink = b0 + b1 + b2 + white * 0.5362f;

        output[i] = pink * gain;
    }
}

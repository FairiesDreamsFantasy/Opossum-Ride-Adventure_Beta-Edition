/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 *
 * Opossum Ride Adventure - Sound 64-bit RBJ Biquad DSP Kernel (C++)
 */

#ifndef OPOSSUM_SOUND_BIQUAD_DSP_KERNEL_HPP
#define OPOSSUM_SOUND_BIQUAD_DSP_KERNEL_HPP

#include <cmath>
#include <cstddef>

namespace OpossumRide::Sound {

struct BiquadCoeffs64 {
    double b0, b1, b2, a1, a2;
    double x1, x2, y1, y2;
};

inline void init_bandpass_biquad(BiquadCoeffs64& f, double freq_hz, double q, double sample_rate) {
    constexpr double kPi = 3.14159265358979323846;
    const double safe_rate = sample_rate > 0.0 ? sample_rate : 44100.0;
    const double safe_q = q > 0.1 ? q : 1.0;
    const double omega = (2.0 * kPi * freq_hz) / safe_rate;
    const double alpha = std::sin(omega) / (2.0 * safe_q);
    const double a0 = 1.0 + alpha;
    f.b0 = alpha / a0;
    f.b1 = 0.0;
    f.b2 = -alpha / a0;
    f.a1 = (-2.0 * std::cos(omega)) / a0;
    f.a2 = (1.0 - alpha) / a0;
    f.x1 = f.x2 = f.y1 = f.y2 = 0.0;
}

inline double process_biquad_sample(BiquadCoeffs64& f, double x0) {
    const double y0 = f.b0 * x0 + f.b1 * f.x1 + f.b2 * f.x2 - f.a1 * f.y1 - f.a2 * f.y2;
    f.x2 = f.x1;
    f.x1 = x0;
    f.y2 = f.y1;
    f.y1 = std::abs(y0) < 1e-18 ? 0.0 : y0;
    return f.y1;
}

} // namespace OpossumRide::Sound

#endif

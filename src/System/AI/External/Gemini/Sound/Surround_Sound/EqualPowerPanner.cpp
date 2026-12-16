/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 *
 * Opossum Ride Adventure - Gemini Sound Equal-Power Stereo & Surround Panner (C++)
 */

#include <cmath>
#include <utility>

namespace OpossumRide::Gemini::Sound {

inline std::pair<double, double> compute_equal_power_pan(double pan_norm) {
    constexpr double kPiHalf = 1.5707963267948966;
    const double clamped = pan_norm < -1.0 ? -1.0 : (pan_norm > 1.0 ? 1.0 : pan_norm);
    const double theta = (clamped + 1.0) * 0.5 * kPiHalf;
    return { std::cos(theta), std::sin(theta) };
}

} // namespace OpossumRide::Gemini::Sound

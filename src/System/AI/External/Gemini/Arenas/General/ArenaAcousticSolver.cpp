/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 *
 * Opossum Ride Adventure - Gemini Arenas Multi-Band Acoustic Tensor Solver (C++)
 */

#include <cmath>
#include <array>

namespace OpossumRide::Gemini::Arenas {

inline std::array<double, 4> compute_multiband_rt60(
    double volume_m3,
    double surface_area_m2,
    const std::array<double, 4>& band_alphas
) {
    std::array<double, 4> rt60{};
    const double v = volume_m3 > 1.0 ? volume_m3 : 100.0;
    const double s = surface_area_m2 > 1.0 ? surface_area_m2 : 100.0;
    for (std::size_t i = 0; i < 4; ++i) {
        const double alpha = band_alphas[i] < 0.01 ? 0.01 : (band_alphas[i] > 0.99 ? 0.99 : band_alphas[i]);
        const double denom = -s * std::log(1.0 - alpha);
        rt60[i] = denom > 1e-6 ? (0.161 * v) / denom : 0.5;
    }
    return rt60;
}

} // namespace OpossumRide::Gemini::Arenas

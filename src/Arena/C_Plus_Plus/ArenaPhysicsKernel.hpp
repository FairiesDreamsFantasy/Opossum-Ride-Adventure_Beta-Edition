/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 *
 * Opossum Ride Adventure - Arena Surface Friction & Acoustic Decay Kernel (C++)
 */

#ifndef OPOSSUM_ARENA_PHYSICS_KERNEL_HPP
#define OPOSSUM_ARENA_PHYSICS_KERNEL_HPP

#include <cmath>

namespace OpossumRide::Arena {

inline double compute_stribeck_friction(double velocity_ms, double mu_static, double mu_kinetic, double stribeck_v) {
    const double v = std::abs(velocity_ms);
    const double vs = stribeck_v > 1e-4 ? stribeck_v : 0.25;
    const double ratio = v / vs;
    return mu_kinetic + (mu_static - mu_kinetic) * std::exp(-ratio * ratio);
}

inline double compute_sabine_rt60(double volume_m3, double surface_area_m2, double mean_alpha) {
    if (volume_m3 <= 0.0 || surface_area_m2 <= 0.0) return 0.5;
    const double safe_alpha = mean_alpha < 0.01 ? 0.01 : (mean_alpha > 0.99 ? 0.99 : mean_alpha);
    const double eq_absorption = surface_area_m2 * safe_alpha;
    return (0.161 * volume_m3) / eq_absorption;
}

} // namespace OpossumRide::Arena

#endif // OPOSSUM_ARENA_PHYSICS_KERNEL_HPP

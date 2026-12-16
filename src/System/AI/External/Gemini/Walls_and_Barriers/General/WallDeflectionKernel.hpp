/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 *
 * Opossum Ride Adventure - Gemini Walls & Barriers Specular Impulse Reflection (C++)
 */

#ifndef GEMINI_WALL_DEFLECTION_KERNEL_HPP
#define GEMINI_WALL_DEFLECTION_KERNEL_HPP

namespace OpossumRide::Gemini::Walls {

struct Vec2 {
    double x;
    double z;
};

inline Vec2 reflect_velocity(Vec2 v, Vec2 unit_normal, double restitution) {
    const double vn = v.x * unit_normal.x + v.z * unit_normal.z;
    if (vn >= 0.0) return v;
    const double e = restitution < 0.0 ? 0.0 : (restitution > 1.0 ? 1.0 : restitution);
    return {
        v.x - (1.0 + e) * vn * unit_normal.x,
        v.z - (1.0 + e) * vn * unit_normal.z
    };
}

} // namespace OpossumRide::Gemini::Walls

#endif

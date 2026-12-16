/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 *
 * Opossum Ride Adventure - Gemini Obstacles Swept-Sphere Collision Solver (C++)
 */

#include <cmath>

namespace OpossumRide::Gemini::Obstacles {

inline double swept_sphere_toi(
    double ax, double az, double vax, double vaz,
    double bx, double bz, double combined_radius
) {
    const double rx = ax - bx;
    const double rz = az - bz;
    const double c = (rx * rx + rz * rz) - (combined_radius * combined_radius);
    if (c <= 0.0) return 0.0; // Already overlapping
    const double a = vax * vax + vaz * vaz;
    if (a < 1e-8) return -1.0;
    const double b = rx * vax + rz * vaz;
    if (b >= 0.0) return -1.0; // Moving apart
    const double disc = b * b - a * c;
    if (disc < 0.0) return -1.0;
    return (-b - std::sqrt(disc)) / a;
}

} // namespace OpossumRide::Gemini::Obstacles

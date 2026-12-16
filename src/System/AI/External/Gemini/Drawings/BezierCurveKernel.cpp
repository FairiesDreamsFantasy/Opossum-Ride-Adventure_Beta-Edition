/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 *
 * Opossum Ride Adventure - Gemini Drawings & Slides Cubic Bezier Spline Kernel (C++)
 */

#include <array>

namespace OpossumRide::Gemini::Drawings {

struct Pt2D {
    double x;
    double y;
};

inline Pt2D eval_cubic_bezier(Pt2D p0, Pt2D p1, Pt2D p2, Pt2D p3, double t) {
    const double s = t < 0.0 ? 0.0 : (t > 1.0 ? 1.0 : t);
    const double u = 1.0 - s;
    const double u2 = u * u;
    const double s2 = s * s;
    return {
        u2 * u * p0.x + 3.0 * u2 * s * p1.x + 3.0 * u * s2 * p2.x + s2 * s * p3.x,
        u2 * u * p0.y + 3.0 * u2 * s * p1.y + 3.0 * u * s2 * p2.y + s2 * s * p3.y
    };
}

} // namespace OpossumRide::Gemini::Drawings

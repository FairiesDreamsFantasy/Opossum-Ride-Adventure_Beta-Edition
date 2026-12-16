#ifndef SYSTEM_GENERAL_MATH_NUMERICS_HPP
#define SYSTEM_GENERAL_MATH_NUMERICS_HPP

#include <algorithm>

namespace opossum::system::general {

inline double clamp01(double v) {
    return std::clamp(v, 0.0, 1.0);
}

inline double lerp(double a, double b, double t) {
    return a + (b - a) * clamp01(t);
}

inline double smoothstep(double edge0, double edge1, double x) {
    if (edge1 <= edge0) return x >= edge1 ? 1.0 : 0.0;
    double t = clamp01((x - edge0) / (edge1 - edge0));
    return t * t * (3.0 - 2.0 * t);
}

} // namespace opossum::system::general

#endif

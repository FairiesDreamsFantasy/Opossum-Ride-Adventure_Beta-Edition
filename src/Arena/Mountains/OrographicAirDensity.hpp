#ifndef ARENA_MOUNTAINS_OROGRAPHIC_AIR_DENSITY_HPP
#define ARENA_MOUNTAINS_OROGRAPHIC_AIR_DENSITY_HPP

#include <cmath>

namespace opossum::arena::mountains {

inline double effective_gravity_at_altitude(double altitude_m) {
    constexpr double kEarthR = 6371000.0;
    double h = altitude_m > 0.0 ? altitude_m : 0.0;
    double ratio = kEarthR / (kEarthR + h);
    return 9.80665 * ratio * ratio;
}

inline double stamina_altitude_drain_multiplier(double altitude_m) {
    double h = altitude_m > 0.0 ? altitude_m : 0.0;
    return 1.0 + 0.065 * (h / 1000.0);
}

} // namespace opossum::arena::mountains

#endif

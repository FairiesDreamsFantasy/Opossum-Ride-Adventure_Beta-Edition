#ifndef CHARACTERS_OPOSSUMS_SPINE_SPRING_HPP
#define CHARACTERS_OPOSSUMS_SPINE_SPRING_HPP

#include <cmath>

namespace opossum::characters::opossums {

inline double tail_counterbalance_angle_rad(double lateral_accel_mps2, double gravity_mps2 = 9.80665) {
    double g = gravity_mps2 > 0.5 ? gravity_mps2 : 9.80665;
    return std::atan2(lateral_accel_mps2, g) * 0.75;
}

inline double spine_flexion_pitch_rad(double gallop_phase_rad, double amplitude_rad = 0.14) {
    return amplitude_rad * std::sin(gallop_phase_rad);
}

} // namespace opossum::characters::opossums

#endif

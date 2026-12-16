#ifndef SYSTEM_LEVELS_PROGRESSION_BOUNDS_HPP
#define SYSTEM_LEVELS_PROGRESSION_BOUNDS_HPP

#include <algorithm>
#include <cmath>
#include <cstdint>

namespace opossum::system::levels {

inline double target_par_time_seconds(uint32_t level_index, double track_length_m, double base_speed_mps) {
    double speed = std::max(2.0, base_speed_mps) * (1.0 + 0.02 * std::min<uint32_t>(level_index, 30));
    return std::max(5.0, track_length_m / speed);
}

inline uint8_t evaluate_star_rating(double elapsed_s, double par_s) {
    if (par_s <= 0.0) return 1;
    if (elapsed_s <= par_s) return 3;
    if (elapsed_s <= par_s * 1.35) return 2;
    return 1;
}

} // namespace opossum::system::levels

#endif

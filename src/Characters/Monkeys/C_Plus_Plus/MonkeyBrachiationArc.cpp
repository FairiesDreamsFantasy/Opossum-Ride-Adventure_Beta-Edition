#include <algorithm>
#include <cmath>

namespace opossum::characters::monkeys {

inline double vine_tangential_speed_mps(double vine_length_m, double max_angle_rad, double curr_angle_rad, double g = 9.80665) {
    double L = std::max(0.25, vine_length_m);
    double diff = std::max(0.0, std::cos(curr_angle_rad) - std::cos(max_angle_rad));
    return std::sqrt(2.0 * g * L * diff);
}

} // namespace opossum::characters::monkeys

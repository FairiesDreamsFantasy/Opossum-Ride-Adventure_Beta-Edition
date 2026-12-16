#include <algorithm>
#include <cmath>

namespace opossum::characters::sheep {

/* Delany-Bazley empirical porous wool sound absorption approximation */
inline double fleece_sabine_absorption(double frequency_hz, double thickness_m = 0.06) {
    double f = std::max(50.0, frequency_hz);
    double d = std::clamp(thickness_m, 0.01, 0.2);
    double kh = (2.0 * 3.141592653589793 * f * d) / 343.2;
    double alpha = 1.0 - std::exp(-0.85 * kh);
    return std::clamp(alpha, 0.05, 0.96);
}

} // namespace opossum::characters::sheep

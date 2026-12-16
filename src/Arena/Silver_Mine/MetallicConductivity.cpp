#include <algorithm>
#include <cmath>

namespace opossum::arena::silver_mine {

inline double silver_lambertian_highlight(double n_dot_l, double n_dot_h, double shininess) {
    double diff = std::max(0.0, n_dot_l) * 0.35;
    double spec = std::pow(std::max(0.0, n_dot_h), std::clamp(shininess, 4.0, 256.0)) * 0.96;
    return std::clamp(diff + spec, 0.0, 1.0);
}

} // namespace opossum::arena::silver_mine

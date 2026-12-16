#include <algorithm>
#include <cmath>

namespace opossum::system::ai {

inline double logistic_response_curve(double x, double steepness, double midpoint) {
    double k = std::clamp(steepness, 0.1, 50.0);
    double exponent = -k * (x - midpoint);
    return 1.0 / (1.0 + std::exp(exponent));
}

inline double geometric_utility_mean(const double* scores, int count) {
    if (!scores || count <= 0) return 0.0;
    double product = 1.0;
    for (int i = 0; i < count; ++i) {
        product *= std::clamp(scores[i], 0.0, 1.0);
    }
    return std::pow(product, 1.0 / static_cast<double>(count));
}

} // namespace opossum::system::ai

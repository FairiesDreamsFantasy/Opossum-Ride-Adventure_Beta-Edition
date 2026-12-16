#include <cmath>

namespace opossum::arena::diamond_mine {

/* Diamond Cauchy refractive dispersion equation n(lambda_um) */
inline double diamond_refractive_index(double wavelength_um) {
    double lam = wavelength_um > 0.35 ? wavelength_um : 0.589;
    double inv2 = 1.0 / (lam * lam);
    return 2.3782 + 0.01325 * inv2 + 0.00041 * inv2 * inv2;
}

inline double fresnel_critical_angle_rad(double n_crystal) {
    double n = n_crystal > 1.0 ? n_crystal : 1.0;
    return std::asin(1.0 / n);
}

} // namespace opossum::arena::diamond_mine

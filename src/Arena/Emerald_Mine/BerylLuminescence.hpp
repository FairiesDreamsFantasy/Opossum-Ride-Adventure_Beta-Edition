#ifndef ARENA_EMERALD_BERYL_LUMINESCENCE_HPP
#define ARENA_EMERALD_BERYL_LUMINESCENCE_HPP

#include <cmath>

namespace opossum::arena::emerald_mine {

inline double emerald_phosphorescence_intensity(double t_seconds, double tau_s = 1.8) {
    double t = t_seconds > 0.0 ? t_seconds : 0.0;
    double tau = tau_s > 0.05 ? tau_s : 1.8;
    return std::exp(-t / tau);
}

inline double beryl_birefringence_phase(double thickness_mm, double delta_n = 0.006, double wavelength_mm = 0.000532) {
    return (6.283185307179586 * thickness_mm * delta_n) / (wavelength_mm > 1e-6 ? wavelength_mm : 0.000532);
}

} // namespace opossum::arena::emerald_mine

#endif

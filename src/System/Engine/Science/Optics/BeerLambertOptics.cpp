#include <cmath>

namespace opossum::system::engine::science {

/* Beer-Lambert atmospheric light transmittance */
inline double beer_lambert_transmittance(double extinction_coeff, double optical_path_m) {
    double k = extinction_coeff > 0.0 ? extinction_coeff : 0.0;
    double d = optical_path_m > 0.0 ? optical_path_m : 0.0;
    return std::exp(-k * d);
}

/* Stefan-Boltzmann blackbody radiative flux W/m^2 */
inline double stefan_boltzmann_flux(double emissivity, double temp_kelvin) {
    constexpr double kSigma = 5.670374419e-8;
    double eps = emissivity < 0.0 ? 0.0 : (emissivity > 1.0 ? 1.0 : emissivity);
    double t = temp_kelvin > 0.0 ? temp_kelvin : 0.0;
    double t2 = t * t;
    return eps * kSigma * t2 * t2;
}

} // namespace opossum::system::engine::science

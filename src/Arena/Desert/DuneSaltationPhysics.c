#include <math.h>

/* Bagnold aeolian sand transport flux proportional to (u* - u*_t)^3 */
double bagnold_sand_flux(double shear_velocity_mps, double threshold_velocity_mps, double air_density) {
    if (shear_velocity_mps <= threshold_velocity_mps) return 0.0;
    double du = shear_velocity_mps - threshold_velocity_mps;
    double rho = (air_density > 0.1) ? air_density : 1.225;
    double g = 9.80665;
    return 1.8 * (rho / g) * (du * du * du);
}

double sand_sinkage_drag_factor(double foot_load_kpa) {
    double p = (foot_load_kpa > 0.0) ? foot_load_kpa : 0.0;
    return 1.0 + 0.015 * sqrt(p);
}

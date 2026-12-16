#include <math.h>

/* Euler-Bernoulli free-free metallic chime tube fundamental frequency */
double wind_chime_fundamental_hz(double length_m, double outer_radius_m, double elastic_modulus_pa, double density_kg_m3) {
    if (length_m <= 0.02 || outer_radius_m <= 0.001 || elastic_modulus_pa <= 0.0 || density_kg_m3 <= 0.0) {
        return 440.0;
    }
    /* Hollow thin-wall radius of gyration approximation k ~ R / sqrt(2) */
    double k_gyration = outer_radius_m * 0.7071067811865476;
    double wave_speed = sqrt(elastic_modulus_pa / density_kg_m3);
    /* First mode constant lambda_1^2 / (2*pi) = (4.73004^2) / (2*pi) = 3.560845 */
    return 3.560845 * (k_gyration * wave_speed) / (length_m * length_m);
}

double wind_chime_strike_gain(double wind_speed_mps, double threshold_mps) {
    if (wind_speed_mps <= threshold_mps) return 0.0;
    double excess = wind_speed_mps - threshold_mps;
    double gain = 1.0 - exp(-0.35 * excess);
    return (gain > 1.0) ? 1.0 : gain;
}

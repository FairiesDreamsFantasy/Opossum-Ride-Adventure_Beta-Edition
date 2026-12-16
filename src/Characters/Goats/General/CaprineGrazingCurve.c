#include <math.h>

/* Goat grazing head-dip sinusoidal oscillation & hill ramp slope scaling */
double goat_grazing_head_dip(double phase_rad, double dip_amplitude_m) {
    double s = 0.5 * (1.0 - cos(phase_rad));
    return dip_amplitude_m * s;
}

double goat_hoof_knoll_elevation(double local_x, double knoll_width_m, double knoll_height_m) {
    if (knoll_width_m <= 0.1) return 0.0;
    double half_w = 0.5 * knoll_width_m;
    if (fabs(local_x) >= half_w) return 0.0;
    double u = local_x / half_w;
    return knoll_height_m * (1.0 - u * u);
}

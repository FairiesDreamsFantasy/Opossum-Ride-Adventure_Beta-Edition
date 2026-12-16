#include "ArenaGeometryKernel.h"
#include <math.h>

double arena_clamp_lane_x(double x, double half_width) {
    double hw = (half_width > 0.1) ? half_width : 0.1;
    if (x < -hw) return -hw;
    if (x > hw) return hw;
    return x;
}

double arena_braking_distance_m(double speed_mps, double mu_friction, double gravity_mps2) {
    double v = fabs(speed_mps);
    double mu = (mu_friction > 0.02) ? mu_friction : 0.02;
    double g = (gravity_mps2 > 0.5) ? gravity_mps2 : 9.80665;
    return (v * v) / (2.0 * mu * g);
}

int32_t arena_nearest_lane_index(double x, double lane_spacing_m) {
    double spacing = (lane_spacing_m > 0.25) ? lane_spacing_m : 3.2;
    double ratio = x / spacing;
    if (ratio < -0.5) return -1;
    if (ratio > 0.5) return 1;
    return 0;
}

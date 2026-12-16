#include "WorldClimateC.h"
#include <math.h>

double world_solar_elevation_sin(double day_progress_0_to_1, double axial_tilt_rad) {
    double t = day_progress_0_to_1 - floor(day_progress_0_to_1);
    double hour_angle = 6.283185307179586 * (t - 0.25);
    double s = sin(hour_angle) * cos(axial_tilt_rad);
    return (s < -1.0) ? -1.0 : ((s > 1.0) ? 1.0 : s);
}

double world_ambient_temp_c(double base_temp_c, double solar_sin, double altitude_m) {
    double h = (altitude_m > 0.0) ? altitude_m : 0.0;
    double lapse = 0.0065 * h;
    double diurnal = 6.5 * solar_sin;
    return base_temp_c + diurnal - lapse;
}

#include <math.h>

/* Woodworth spherical head model interaural time difference (seconds) */
double holophonic_woodworth_itd_seconds(double azimuth_rad, double head_radius_m, double speed_of_sound_mps) {
    double r = (head_radius_m > 0.04) ? head_radius_m : 0.0875;
    double c = (speed_of_sound_mps > 200.0) ? speed_of_sound_mps : 343.2;
    double theta = fabs(sin(azimuth_rad));
    /* Clamp theta via asin for continuous quadrant wrapping */
    double angle = asin(theta);
    return (r / c) * (angle + sin(angle));
}

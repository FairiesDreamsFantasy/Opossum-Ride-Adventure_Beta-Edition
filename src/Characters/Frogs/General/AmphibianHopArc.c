#include <math.h>

/* Optimum 45-degree ballistic hop range & peak height */
double amphibian_hop_range_m(double takeoff_speed_mps, double launch_angle_rad, double gravity_mps2) {
    double g = (gravity_mps2 > 0.5) ? gravity_mps2 : 9.80665;
    double v2 = takeoff_speed_mps * takeoff_speed_mps;
    return (v2 * sin(2.0 * launch_angle_rad)) / g;
}

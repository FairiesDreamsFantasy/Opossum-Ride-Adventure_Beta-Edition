#ifndef ARENA_GEOMETRY_KERNEL_H
#define ARENA_GEOMETRY_KERNEL_H

#include <stdint.h>

double arena_clamp_lane_x(double x, double half_width);
double arena_braking_distance_m(double speed_mps, double mu_friction, double gravity_mps2);
int32_t arena_nearest_lane_index(double x, double lane_spacing_m);

#endif

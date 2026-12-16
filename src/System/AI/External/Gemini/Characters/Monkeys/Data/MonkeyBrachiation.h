#ifndef MONKEY_TROOP_COHESION_H
#define MONKEY_TROOP_COHESION_H

#include <math.h>

static inline double monkey_swing_period_s(double vine_length_m, double gravity_mps2) {
    double L = (vine_length_m > 0.25) ? vine_length_m : 0.25;
    double g = (gravity_mps2 > 0.1) ? gravity_mps2 : 9.80665;
    return 6.283185307179586 * sqrt(L / g);
}

static inline double monkey_troop_attention_weight(double distance_m, double max_range_m) {
    if (distance_m <= 0.0) return 1.0;
    if (distance_m >= max_range_m || max_range_m <= 0.0) return 0.0;
    double u = 1.0 - (distance_m / max_range_m);
    return u * u;
}

#endif

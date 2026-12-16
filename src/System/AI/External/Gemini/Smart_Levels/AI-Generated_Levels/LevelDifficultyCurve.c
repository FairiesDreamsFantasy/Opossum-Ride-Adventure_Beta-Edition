/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 *
 * Opossum Ride Adventure - Smart Levels Logistic Difficulty Curve (ISO C)
 */

#include <math.h>

double gemini_level_logistic_difficulty(int level_id, double midpoint_level, double steepness) {
    double k = steepness > 0.01 ? steepness : 0.18;
    double x = (double)level_id - midpoint_level;
    return 1.0 / (1.0 + exp(-k * x));
}

double gemini_level_obstacle_spacing_m(int level_id, double base_spacing_m) {
    double d = gemini_level_logistic_difficulty(level_id, 12.0, 0.16);
    double safe_base = base_spacing_m > 10.0 ? base_spacing_m : 32.0;
    return safe_base * (1.25 - 0.55 * d);
}

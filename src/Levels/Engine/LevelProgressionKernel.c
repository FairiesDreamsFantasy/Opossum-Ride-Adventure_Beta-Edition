/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 *
 * Opossum Ride Adventure - Levels Progression & Density Scaling Implementation (ISO C)
 */

#include "LevelProgressionKernel.h"

double levels_compute_target_distance(int level_id, int world_id) {
    int safe_lvl = level_id < 0 ? 0 : level_id;
    int safe_world = world_id < 1 ? 1 : world_id;
    double base = 1500.0 + (double)safe_lvl * 300.0 + (double)(safe_world - 1) * 450.0;
    return base * 0.7;
}

double levels_compute_opponent_frequency(int level_id, double difficulty_scale) {
    int safe_lvl = level_id < 0 ? 0 : level_id;
    double scale = difficulty_scale > 0.1 ? difficulty_scale : 1.0;
    return (0.5 + (double)safe_lvl * 0.15) * scale;
}

int levels_compute_tick_density(int level_id) {
    int safe_lvl = level_id < 0 ? 0 : level_id;
    return 6 + (safe_lvl % 8);
}

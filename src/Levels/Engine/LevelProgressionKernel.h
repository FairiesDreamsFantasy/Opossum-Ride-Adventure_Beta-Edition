/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 *
 * Opossum Ride Adventure - Levels Progression & Density Scaling Header (ISO C)
 */

#ifndef OPOSSUM_LEVEL_PROGRESSION_KERNEL_H
#define OPOSSUM_LEVEL_PROGRESSION_KERNEL_H

#ifdef __cplusplus
extern "C" {
#endif

double levels_compute_target_distance(int level_id, int world_id);
double levels_compute_opponent_frequency(int level_id, double difficulty_scale);
int levels_compute_tick_density(int level_id);

#ifdef __cplusplus
}
#endif

#endif

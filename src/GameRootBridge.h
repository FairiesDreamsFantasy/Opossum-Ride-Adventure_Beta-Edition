#ifndef SRC_GAME_ROOT_BRIDGE_H
#define SRC_GAME_ROOT_BRIDGE_H

#include <stdint.h>

uint64_t game_root_quantize_pose_hash(int32_t world_id, int32_t level_id, double x_m, double y_m, double z_m);

#endif

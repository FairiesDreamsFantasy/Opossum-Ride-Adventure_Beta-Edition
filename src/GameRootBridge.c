#include "GameRootBridge.h"
#include <math.h>

uint64_t game_root_quantize_pose_hash(int32_t world_id, int32_t level_id, double x_m, double y_m, double z_m) {
    int64_t qx = llround(x_m * 100.0);
    int64_t qy = llround(y_m * 100.0);
    int64_t qz = llround(z_m * 100.0);
    uint64_t h = 0xcbf29ce484222325ULL;
    uint64_t vals[5] = {
        (uint64_t)(int64_t)world_id,
        (uint64_t)(int64_t)level_id,
        (uint64_t)qx,
        (uint64_t)qy,
        (uint64_t)qz
    };
    for (int i = 0; i < 5; ++i) {
        for (int b = 0; b < 64; b += 8) {
            h ^= (vals[i] >> b) & 0xFFULL;
            h *= 0x100000001b3ULL;
        }
    }
    return h;
}

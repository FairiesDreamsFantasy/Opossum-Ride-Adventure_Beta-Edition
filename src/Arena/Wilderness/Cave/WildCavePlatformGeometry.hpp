#ifndef ARENA_WILDERNESS_STONE_PLATFORM_HPP
#define ARENA_WILDERNESS_STONE_PLATFORM_HPP

namespace opossum::arena::wilderness {

struct StonePlatformSpec {
    double width_m = 6.0;
    double height_m = 1.1;
};

inline bool lands_on_stone_platform(
    double player_x,
    double player_y,
    double player_z,
    double plat_x,
    double plat_z,
    const StonePlatformSpec& spec
) {
    double half_w = spec.width_m * 0.5;
    double half_d = spec.width_m * 0.5;
    bool within_xz = (player_x >= plat_x - half_w && player_x <= plat_x + half_w) &&
                     (player_z >= plat_z - half_d && player_z <= plat_z + half_d);
    return within_xz && player_y >= (spec.height_m - 0.15);
}

} // namespace opossum::arena::wilderness

#endif

#ifndef WORLD_BOUNDARY_INVARIANT_HPP
#define WORLD_BOUNDARY_INVARIANT_HPP

namespace opossum::world {

inline bool is_valid_world_level(int world_id, int level_id) {
    switch (world_id) {
        case 1: return level_id >= 0 && level_id <= 40;
        case 2: return level_id >= 0 && level_id <= 7;
        case 3: return level_id >= 0 && level_id <= 30;
        case 4: return level_id >= 1 && level_id <= 40;
        default: return false;
    }
}

} // namespace opossum::world

#endif

#ifndef ARENA_CROP_ROW_GEOMETRY_HPP
#define ARENA_CROP_ROW_GEOMETRY_HPP

#include <cstdint>

namespace opossum::arena::crop_field {

inline double triangular_fence_spacing_m(uint32_t seed, uint32_t index) {
    uint64_t h = (static_cast<uint64_t>(seed) * 6364136223846793005ULL) ^
                 (static_cast<uint64_t>(index) * 1442695040888963407ULL + 1ULL);
    h ^= h >> 30;
    h *= 0xbf58476d1ce4e5b9ULL;
    h ^= h >> 27;
    double unit = static_cast<double>(h & 0xFFFFFFULL) / static_cast<double>(0x1000000ULL);
    return 500.0 + unit * 1500.0; // Strictly [500m, 2000m]
}

inline double triangular_fence_height_m() {
    return 1.4; // Exceeds 0.8m standard opossum jump height for hurdle challenge
}

} // namespace opossum::arena::crop_field

#endif

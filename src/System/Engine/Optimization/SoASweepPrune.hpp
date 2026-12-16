#ifndef SYSTEM_ENGINE_OPTIMIZATION_AOS_SOA_HPP
#define SYSTEM_ENGINE_OPTIMIZATION_AOS_SOA_HPP

#include <cstddef>

namespace opossum::system::engine::opt {

struct LaneBoundsSoA {
    double* min_x;
    double* max_x;
    double* min_z;
    double* max_z;
    size_t count;
};

inline size_t count_overlaps_x_sweep(const LaneBoundsSoA& bounds, double query_min_x, double query_max_x) {
    size_t hits = 0;
    for (size_t i = 0; i < bounds.count; ++i) {
        if (bounds.max_x[i] >= query_min_x && bounds.min_x[i] <= query_max_x) {
            ++hits;
        }
    }
    return hits;
}

} // namespace opossum::system::engine::opt

#endif

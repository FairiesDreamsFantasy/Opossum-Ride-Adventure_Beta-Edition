#ifndef SYSTEM_ITEMS_PROXIMITY_KERNEL_HPP
#define SYSTEM_ITEMS_PROXIMITY_KERNEL_HPP

#include <cmath>

namespace opossum::system::items {

inline double item_pickup_distance_sq(double ax, double ay, double az, double bx, double by, double bz) {
    double dx = ax - bx;
    double dy = ay - by;
    double dz = az - bz;
    return dx * dx + dy * dy + dz * dz;
}

inline bool is_within_pickup_radius(double dist_sq, double radius) {
    double r = radius > 0.0 ? radius : 0.0;
    return dist_sq <= (r * r);
}

} // namespace opossum::system::items

#endif

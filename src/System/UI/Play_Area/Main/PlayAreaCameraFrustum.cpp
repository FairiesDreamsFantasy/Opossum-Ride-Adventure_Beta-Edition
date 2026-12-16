#include <algorithm>
#include <cmath>

namespace opossum::system::ui::playarea {

struct ProjectedPoint {
    double screen_x;
    double screen_y;
    double scale;
    bool visible;
};

inline ProjectedPoint project_lane_world_point(
    double world_x,
    double world_y,
    double depth_z,
    double focal_length_px,
    double viewport_w,
    double viewport_h
) {
    if (depth_z <= 0.1) {
        return {0.0, 0.0, 0.0, false};
    }
    double scale = focal_length_px / depth_z;
    double sx = (viewport_w * 0.5) + world_x * scale;
    double sy = (viewport_h * 0.55) - world_y * scale;
    return {sx, sy, scale, true};
}

} // namespace opossum::system::ui::playarea

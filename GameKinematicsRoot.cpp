#include <algorithm>
#include <cmath>

namespace opossum::root {

struct RootKinematicState {
    double pos_x;
    double pos_y;
    double pos_z;
    double vel_x;
    double vel_y;
    double vel_z;
};

inline RootKinematicState rk4_integrate_vertical(
    RootKinematicState state,
    double gravity_mps2,
    double air_drag_per_m,
    double dt_s
) {
    double dt = std::clamp(dt_s, 0.0, 0.25);
    double g = std::max(0.5, gravity_mps2);
    double k = std::max(0.0, air_drag_per_m);

    auto accel_y = [&](double vy) {
        return -g - k * vy * std::abs(vy);
    };

    double y1 = state.pos_y;
    double v1 = state.vel_y;
    double a1 = accel_y(v1);

    double v2 = v1 + 0.5 * dt * a1;
    double a2 = accel_y(v2);

    double v3 = v1 + 0.5 * dt * a2;
    double a3 = accel_y(v3);

    double v4 = v1 + dt * a3;
    double a4 = accel_y(v4);

    state.pos_y = std::max(0.0, y1 + (dt / 6.0) * (v1 + 2.0 * v2 + 2.0 * v3 + v4));
    state.vel_y = v1 + (dt / 6.0) * (a1 + 2.0 * a2 + 2.0 * a3 + a4);
    state.pos_x += state.vel_x * dt;
    state.pos_z += state.vel_z * dt;
    return state;
}

} // namespace opossum::root

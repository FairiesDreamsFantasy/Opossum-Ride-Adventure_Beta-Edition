#ifndef ARENA_CAVE_ECHO_HELMHOLTZ_HPP
#define ARENA_CAVE_ECHO_HELMHOLTZ_HPP

#include <cmath>

namespace opossum::arena::cave {

inline double cave_helmholtz_hz(
    double aperture_area_m2,
    double neck_length_m,
    double chamber_volume_m3,
    double speed_of_sound_mps = 340.0
) {
    double A = aperture_area_m2 > 0.05 ? aperture_area_m2 : 0.05;
    double L = neck_length_m > 0.1 ? neck_length_m : 0.1;
    double V = chamber_volume_m3 > 1.0 ? chamber_volume_m3 : 1.0;
    return (speed_of_sound_mps / (2.0 * 3.141592653589793)) * std::sqrt(A / (V * L));
}

inline double cave_rock_absorption_eyring(double mean_free_path_m, double avg_alpha) {
    double a = avg_alpha < 0.02 ? 0.02 : (avg_alpha > 0.98 ? 0.98 : avg_alpha);
    double ln_term = -std::log(1.0 - a);
    return (0.161 * mean_free_path_m) / (ln_term > 1e-4 ? ln_term : 1e-4);
}

} // namespace opossum::arena::cave

#endif

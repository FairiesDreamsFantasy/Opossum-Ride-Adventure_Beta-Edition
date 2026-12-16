#include <algorithm>

namespace opossum::system::characters {

struct CharacterEnvelope {
    double shoulder_height_in;
    double body_length_in;
    double max_gallop_mps;
    double aerodynamic_cd;
};

inline bool verify_opossum_envelope(bool is_jill, double shoulder_in, double length_in) {
    if (is_jill) {
        return shoulder_in >= 60.0 && length_in >= 84.0;
    }
    return shoulder_in >= 36.0 && length_in >= 58.0;
}

inline double compute_stride_impulse(const CharacterEnvelope& env, double mass_kg, double terrain_grip) {
    double grip = std::clamp(terrain_grip, 0.05, 1.5);
    return mass_kg * env.max_gallop_mps * grip;
}

} // namespace opossum::system::characters

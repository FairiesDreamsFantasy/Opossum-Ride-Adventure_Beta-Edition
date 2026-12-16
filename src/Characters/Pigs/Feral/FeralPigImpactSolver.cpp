#include <algorithm>

namespace opossum::characters::pigs {

enum class ImpactOutcome {
    PassThrough = 0,
    StunPig = 1,
    SmashPig = 2
};

/* Boar 99.79kg vs Sow 79.38kg jump-impact stun/smash threshold model */
inline ImpactOutcome evaluate_jump_impact(
    double mounted_impulse_ns,
    double pig_mass_kg,
    bool already_stunned
) {
    if (already_stunned) {
        return ImpactOutcome::SmashPig;
    }
    double threshold_ns = std::max(50.0, pig_mass_kg) * 18.5;
    if (mounted_impulse_ns >= threshold_ns) {
        return ImpactOutcome::SmashPig;
    }
    return ImpactOutcome::StunPig;
}

} // namespace opossum::characters::pigs

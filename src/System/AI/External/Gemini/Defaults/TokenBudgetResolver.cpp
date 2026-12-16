/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 *
 * Opossum Ride Adventure - Gemini Defaults Quota & Token Cap Solver (C++)
 */

#include <algorithm>

namespace OpossumRide::Gemini::Defaults {

inline int resolve_effective_output_tokens(int requested, int tier_max, int safety_reserve) {
    const int avail = std::max(256, tier_max - std::max(0, safety_reserve));
    return std::max(128, std::min(requested > 0 ? requested : avail, avail));
}

} // namespace OpossumRide::Gemini::Defaults

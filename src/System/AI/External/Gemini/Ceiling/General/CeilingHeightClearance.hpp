/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 *
 * Opossum Ride Adventure - Gemini Ceiling Headroom Clearance & Reflection Kernel (C++)
 */

#ifndef GEMINI_CEILING_CLEARANCE_HPP
#define GEMINI_CEILING_CLEARANCE_HPP

namespace OpossumRide::Gemini::Ceiling {

inline bool check_rider_headroom(double floor_y, double ceiling_y, double mount_height_m, double rider_height_m) {
    const double clearance = ceiling_y - floor_y;
    const double total_height = (mount_height_m > 0.0 ? mount_height_m : 1.7) + (rider_height_m > 0.0 ? rider_height_m : 1.6);
    return clearance >= (total_height + 0.35);
}

inline double specular_reflection_attenuation(double incident_energy, double absorption_alpha) {
    const double alpha = absorption_alpha < 0.0 ? 0.0 : (absorption_alpha > 1.0 ? 1.0 : absorption_alpha);
    return incident_energy * (1.0 - alpha);
}

} // namespace OpossumRide::Gemini::Ceiling

#endif

/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 *
 * Opossum Ride Adventure - Gemini Engine Atmosphere, Biology, Physics & Graphics Kernel (C++)
 */

#ifndef GEMINI_ENGINE_SCIENCE_KERNELS_HPP
#define GEMINI_ENGINE_SCIENCE_KERNELS_HPP

#include <cmath>

namespace OpossumRide::Gemini::Engine {

inline double barometric_speed_of_sound(double temp_celsius) {
    const double t_kelvin = (temp_celsius + 273.15) > 50.0 ? (temp_celsius + 273.15) : 50.0;
    return 20.05 * std::sqrt(t_kelvin);
}

inline double metabolic_kleiber_bmr_watts(double mass_kg) {
    const double m = mass_kg > 0.05 ? mass_kg : 0.05;
    return 3.4 * std::pow(m, 0.75);
}

} // namespace OpossumRide::Gemini::Engine

#endif

/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 *
 * Opossum Ride Adventure - World Solar Azimuth & Orbital Clock Kernel (C++)
 */

#ifndef OPOSSUM_WORLD_ORBITAL_CLOCK_HPP
#define OPOSSUM_WORLD_ORBITAL_CLOCK_HPP

#include <cmath>

namespace OpossumRide::World {

struct SolarPosition {
    double altitudeDeg;
    double azimuthDeg;
    double irradianceWm2;
};

inline SolarPosition compute_solar_position(double hour_of_day, double latitude_deg) {
    constexpr double kPi = 3.14159265358979323846;
    const double hour_angle = (hour_of_day - 12.0) * 15.0 * (kPi / 180.0);
    const double lat_rad = latitude_deg * (kPi / 180.0);
    const double decl_rad = 12.5 * (kPi / 180.0);

    const double sin_alt = std::sin(lat_rad) * std::sin(decl_rad) +
                           std::cos(lat_rad) * std::cos(decl_rad) * std::cos(hour_angle);
    const double clamped_sin = sin_alt < -1.0 ? -1.0 : (sin_alt > 1.0 ? 1.0 : sin_alt);
    const double alt_rad = std::asin(clamped_sin);
    const double alt_deg = alt_rad * (180.0 / kPi);
    const double az_deg = std::fmod((hour_of_day * 15.0) + 180.0, 360.0);
    const double irradiance = alt_deg > 0.0 ? 1050.0 * std::sin(alt_rad) : 0.0;
    return { alt_deg, az_deg, irradiance };
}

} // namespace OpossumRide::World

#endif

/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 *
 * Opossum Ride Adventure - Gemini Visuals Rec.601 Luminance & Mosaic Downsampler (C++)
 */

#ifndef GEMINI_VISUALS_COLOR_KERNEL_HPP
#define GEMINI_VISUALS_COLOR_KERNEL_HPP

#include <cstdint>

namespace OpossumRide::Gemini::Visuals {

inline uint8_t rec601_luminance(uint8_t r, uint8_t g, uint8_t b) {
    const double lum = 0.299 * r + 0.587 * g + 0.114 * b;
    return lum >= 255.0 ? 255 : static_cast<uint8_t>(lum);
}

} // namespace OpossumRide::Gemini::Visuals

#endif

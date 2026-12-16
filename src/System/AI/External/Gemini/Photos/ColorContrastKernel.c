/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 *
 * Opossum Ride Adventure - Gemini Photos & Lens Contrast Gamma Kernel (ISO C)
 */

#include <math.h>

double gemini_photos_srgb_to_linear(double c) {
    double x = c < 0.0 ? 0.0 : (c > 1.0 ? 1.0 : c);
    return x <= 0.04045 ? (x / 12.92) : pow((x + 0.055) / 1.055, 2.4);
}

double gemini_photos_wcag_contrast(double lum1, double lum2) {
    double l_max = lum1 > lum2 ? lum1 : lum2;
    double l_min = lum1 < lum2 ? lum1 : lum2;
    return (l_max + 0.05) / (l_min + 0.05);
}

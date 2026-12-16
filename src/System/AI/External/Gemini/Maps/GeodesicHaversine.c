/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 *
 * Opossum Ride Adventure - Gemini Maps Great-Circle Haversine & Slope Kernel (ISO C)
 */

#include <math.h>

double gemini_maps_haversine_meters(double lat1_deg, double lon1_deg, double lat2_deg, double lon2_deg) {
    const double kDegToRad = 0.017453292519943295;
    const double kEarthRadiusM = 6371000.0;
    double dlat = (lat2_deg - lat1_deg) * kDegToRad;
    double dlon = (lon2_deg - lon1_deg) * kDegToRad;
    double a = sin(dlat * 0.5) * sin(dlat * 0.5) +
               cos(lat1_deg * kDegToRad) * cos(lat2_deg * kDegToRad) *
               sin(dlon * 0.5) * sin(dlon * 0.5);
    double c = 2.0 * atan2(sqrt(a), sqrt(1.0 - a > 0.0 ? 1.0 - a : 0.0));
    return kEarthRadiusM * c;
}

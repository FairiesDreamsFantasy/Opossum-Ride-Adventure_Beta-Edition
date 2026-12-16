/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 *
 * Opossum Ride Adventure - Gemini Items Magnet Attraction & Nutrition Solver (ISO C)
 */

double gemini_item_magnetic_pull_accel(double distance_m, double pull_radius_m, double max_accel) {
    if (distance_m <= 0.01 || distance_m > pull_radius_m || pull_radius_m <= 0.0) return 0.0;
    double norm = 1.0 - (distance_m / pull_radius_m);
    return max_accel * norm * norm;
}

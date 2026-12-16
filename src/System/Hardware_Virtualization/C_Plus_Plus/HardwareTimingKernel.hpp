/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 *
 * Opossum Ride Adventure - Hardware Virtualization Timing & Frame-Spike Filter (C++)
 */

#ifndef OPOSSUM_HARDWARE_TIMING_KERNEL_HPP
#define OPOSSUM_HARDWARE_TIMING_KERNEL_HPP

namespace OpossumRide::Hardware {

inline double clamp_delta_seconds(double raw_dt_sec, double min_dt, double max_dt) {
    if (raw_dt_sec != raw_dt_sec) return min_dt; // NaN guard
    if (raw_dt_sec < min_dt) return min_dt;
    if (raw_dt_sec > max_dt) return max_dt;
    return raw_dt_sec;
}

inline double compute_ema_frametime_ms(double prev_ema_ms, double sample_ms, double alpha) {
    const double safe_alpha = alpha < 0.01 ? 0.01 : (alpha > 1.0 ? 1.0 : alpha);
    return prev_ema_ms + safe_alpha * (sample_ms - prev_ema_ms);
}

} // namespace OpossumRide::Hardware

#endif

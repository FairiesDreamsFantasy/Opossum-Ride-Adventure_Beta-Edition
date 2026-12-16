/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 *
 * Opossum Ride Adventure - Gemini UI Perspective Projection Viewport Helper (ISO C)
 */

double gemini_ui_project_scale(double depth_z, double focal_length) {
    double safe_focal = focal_length > 1.0 ? focal_length : 300.0;
    double safe_z = depth_z > 1.0 ? depth_z : 1.0;
    return safe_focal / (safe_focal + safe_z);
}

// SPDX-License-Identifier: Apache-2.0
// Opossum Ride Adventure - Gemini Input Radial Deadzone & Response Curve Filter (Rust)

pub fn apply_radial_deadzone(x: f64, y: f64, deadzone: f64) -> (f64, f64) {
    let dz = deadzone.clamp(0.0, 0.5);
    let mag = (x * x + y * y).sqrt();
    if mag <= dz || mag <= 1e-8 {
        return (0.0, 0.0);
    }
    let rescaled = ((mag - dz) / (1.0 - dz)).min(1.0);
    let scale = rescaled / mag;
    (x * scale, y * scale)
}

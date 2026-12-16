/// Poincare Disk Hyperbolic Geodesic Metric for Non-Euclidean Lanes in Rust

pub fn poincare_hyperbolic_distance(ux: f64, uy: f64, vx: f64, vy: f64) -> f64 {
    let nu2 = (ux * ux + uy * uy).min(0.999999);
    let nv2 = (vx * vx + vy * vy).min(0.999999);
    let dx = ux - vx;
    let dy = uy - vy;
    let diff2 = dx * dx + dy * dy;
    let arg = 1.0 + (2.0 * diff2) / ((1.0 - nu2) * (1.0 - nv2)).max(1e-9);
    arg.acosh()
}

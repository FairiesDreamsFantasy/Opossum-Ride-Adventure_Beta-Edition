// SPDX-License-Identifier: Apache-2.0
// Opossum Ride Adventure - Gemini Heuristics Exponential Cost Evaluator (Rust)

pub fn evaluate_manhattan_weighted_heuristic(dx: f64, dz: f64, friction_mu: f64, hazard_weight: f64) -> f64 {
    let base_dist = (dx * dx + dz * dz).sqrt();
    let traction_penalty = 1.0 / friction_mu.clamp(0.15, 1.5);
    base_dist * traction_penalty + hazard_weight.max(0.0)
}

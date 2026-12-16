// SPDX-License-Identifier: Apache-2.0
// Opossum Ride Adventure - Gemini Flooring Substrate Restitution & Friction Model (Rust)

#[derive(Debug, Clone, Copy)]
pub struct FlooringMaterial {
    pub mu_static: f64,
    pub mu_kinetic: f64,
    pub restitution: f64,
    pub impact_damping: f64,
}

impl FlooringMaterial {
    pub fn bounce_velocity(&self, incoming_vy: f64) -> f64 {
        let e = self.restitution.clamp(0.0, 0.95);
        let d = (1.0 - self.impact_damping).clamp(0.1, 1.0);
        -incoming_vy * e * d
    }
}

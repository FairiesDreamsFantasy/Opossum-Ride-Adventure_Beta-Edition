/// Moose Antler & Shoulder Clearance Physics in Rust

#[derive(Clone, Copy, Debug)]
pub struct MooseKinematics {
    pub shoulder_height_m: f64,
    pub antler_span_m: f64,
    pub mass_kg: f64,
}

impl MooseKinematics {
    pub fn stride_inertia(&self, velocity_mps: f64) -> f64 {
        self.mass_kg * velocity_mps
    }

    pub fn clears_overhead_branch(&self, branch_height_m: f64, rider_height_m: f64) -> bool {
        branch_height_m > (self.shoulder_height_m + rider_height_m * 0.65)
    }

    pub fn clears_gate_width(&self, gate_width_m: f64) -> bool {
        gate_width_m > (self.antler_span_m + 0.30)
    }
}

/// Mohr-Coulomb Quarry Rock Shear Envelope in Rust

pub fn mohr_coulomb_shear_strength_kpa(
    cohesion_kpa: f64,
    normal_stress_kpa: f64,
    friction_angle_deg: f64,
) -> f64 {
    let c = cohesion_kpa.max(0.0);
    let sigma = normal_stress_kpa.max(0.0);
    let phi_rad = friction_angle_deg.clamp(0.0, 65.0).to_radians();
    c + sigma * phi_rad.tan()
}

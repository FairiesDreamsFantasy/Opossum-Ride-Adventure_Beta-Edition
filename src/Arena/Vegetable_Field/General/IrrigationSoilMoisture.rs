/// Soil Moisture Traction Curve for Irrigated Vegetable Fields in Rust

pub fn irrigated_soil_traction(moisture_ratio: f64, base_mu: f64) -> f64 {
    let m = moisture_ratio.clamp(0.0, 1.0);
    // Peak cohesion near 0.25 saturation, mud slip beyond 0.70
    let modifier = if m <= 0.25 {
        0.92 + 0.32 * (m / 0.25)
    } else {
        1.0 - 0.38 * ((m - 0.25) / 0.75)
    };
    (base_mu * modifier).clamp(0.35, 1.25)
}

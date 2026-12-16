/// Avian Wing Loading & Flutter Burst Frequency in Rust

pub fn wing_loading_kg_per_m2(mass_kg: f64, wing_area_m2: f64) -> f64 {
    mass_kg.max(0.1) / wing_area_m2.max(0.01)
}

pub fn burst_wingbeat_hz(wing_span_m: f64) -> f64 {
    // Allometric flapping scaling f ~ b^(-0.88)
    10.5 * wing_span_m.max(0.2).powf(-0.88)
}

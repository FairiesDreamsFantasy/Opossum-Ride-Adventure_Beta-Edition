/// World 3 Subterranean Mine Geothermal & Barometric Depth Model in Rust

pub fn subterranean_temp_celsius(surface_temp_c: f64, depth_m: f64, gradient_c_per_km: f64) -> f64 {
    let d = depth_m.max(0.0);
    let grad = gradient_c_per_km.clamp(10.0, 60.0);
    surface_temp_c + (d / 1000.0) * grad
}

pub fn subterranean_pressure_pa(depth_m: f64) -> f64 {
    let d = depth_m.max(0.0);
    101325.0 * (d / 8400.0).exp()
}

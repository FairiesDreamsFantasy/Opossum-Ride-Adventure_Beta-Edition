/// Off-Path Goat Farm Pasture Corridor Clamp in Rust ([8.2m, 17.4m] off track)

pub fn clamp_pasture_lateral_m(raw_x: f64) -> f64 {
    let sign = if raw_x < 0.0 { -1.0 } else { 1.0 };
    let mag = raw_x.abs().clamp(8.2, 17.4);
    sign * mag
}

pub fn is_safely_off_track(x: f64) -> bool {
    x.abs() >= 8.2
}

/// Froude Number Gait Transition Criterion for Quadrupeds in Rust

pub fn quadruped_froude_number(speed_mps: f64, hip_height_m: f64, gravity_mps2: f64) -> f64 {
    let h = hip_height_m.max(0.05);
    let g = gravity_mps2.max(0.1);
    (speed_mps * speed_mps) / (g * h)
}

pub fn classify_gait_from_froude(fr: f64) -> &'static str {
    if fr < 0.5 {
        "walk"
    } else if fr < 2.5 {
        "trot"
    } else {
        "gallop"
    }
}

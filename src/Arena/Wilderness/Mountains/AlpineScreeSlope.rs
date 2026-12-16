/// Mountain Scree Angle-of-Repose & Stone Platform Clearance in Rust

pub fn scree_slip_factor(slope_deg: f64, repose_angle_deg: f64) -> f64 {
    let repose = repose_angle_deg.clamp(15.0, 55.0);
    if slope_deg <= repose {
        0.0
    } else {
        ((slope_deg - repose) / (90.0 - repose)).clamp(0.0, 1.0)
    }
}

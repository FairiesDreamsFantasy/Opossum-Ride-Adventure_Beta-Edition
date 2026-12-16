/// Poisson-Disk Minimum Separation Guard for Entity Spawner in Rust

pub fn respects_min_spacing(
    candidate_x: f64,
    candidate_z: f64,
    existing: &[(f64, f64)],
    min_dist: f64,
) -> bool {
    let min_sq = min_dist.max(0.0) * min_dist.max(0.0);
    for &(ex, ez) in existing {
        let dx = candidate_x - ex;
        let dz = candidate_z - ez;
        if (dx * dx + dz * dz) < min_sq {
            return false;
        }
    }
    true
}

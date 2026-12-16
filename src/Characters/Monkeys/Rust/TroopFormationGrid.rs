/// Monkey Troop Flanking Offset & Leader Cohesion in Rust

pub fn compute_troop_flank_offset(member_idx: usize, spacing_m: f64) -> (f64, f64) {
    let sp = spacing_m.max(0.5);
    let side = if member_idx % 2 == 0 { 1.0 } else { -1.0 };
    let rank = (member_idx / 2 + 1) as f64;
    (side * rank * sp * 0.85, -rank * sp)
}

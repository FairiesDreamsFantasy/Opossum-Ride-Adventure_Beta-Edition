/// Ownership-Safe Score & Checkpoint State Ledger at Repository Root in Rust

#[derive(Clone, Debug)]
pub struct RootScoreLedger {
    score: u64,
    distance_m: f64,
    combo_multiplier: u32,
}

impl RootScoreLedger {
    pub fn new() -> Self {
        Self {
            score: 0,
            distance_m: 0.0,
            combo_multiplier: 1,
        }
    }

    pub fn award_points(&mut self, base_points: u64) {
        self.score = self.score.saturating_add(base_points.saturating_mul(self.combo_multiplier as u64));
    }

    pub fn advance_distance(&mut self, delta_m: f64) {
        if delta_m.is_finite() && delta_m > 0.0 {
            self.distance_m += delta_m;
        }
    }

    pub fn score(&self) -> u64 {
        self.score
    }
}

// SPDX-License-Identifier: Apache-2.0
// Opossum Ride Adventure - Smart Leaderboard Elo & Speedrun Scoring Kernel (Rust)

pub fn compute_elo_delta(player_rating: f64, opponent_rating: f64, actual_score: f64, k_factor: f64) -> f64 {
    let expected = 1.0 / (1.0 + 10.0_f64.powf((opponent_rating - player_rating) / 400.0));
    k_factor * (actual_score.clamp(0.0, 1.0) - expected)
}

pub fn compute_speedrun_score(distance_m: f64, ticks_eaten: u32, elapsed_sec: f64) -> u64 {
    let time_denom = elapsed_sec.max(1.0);
    let velocity_bonus = (distance_m / time_denom) * 18.0;
    let raw = distance_m + (ticks_eaten as f64) * 50.0 + velocity_bonus;
    raw.max(0.0).round() as u64
}

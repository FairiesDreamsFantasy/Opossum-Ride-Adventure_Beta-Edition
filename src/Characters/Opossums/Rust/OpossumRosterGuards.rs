/// Opossum Roster & Sex-Biometric Guard in Rust

pub const SACRED_JILL_COUNT: usize = 24;
pub const COMPACT_JACK_COUNT: usize = 8;

pub fn meets_jill_minimum_inches(shoulder_height_in: f64, length_in: f64) -> bool {
    shoulder_height_in >= 60.0 && length_in >= 84.0
}

pub fn meets_jack_minimum_inches(shoulder_height_in: f64, length_in: f64) -> bool {
    shoulder_height_in >= 36.0 && length_in >= 58.0
}

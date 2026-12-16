/// Deterministic Level Checkpoint Verification Hash in Rust

pub fn checkpoint_state_hash(level_id: u32, lane: i32, distance_mm: u64, score: u64) -> u64 {
    let mut hash: u64 = 0xcbf29ce484222325;
    let inputs = [
        level_id as u64,
        (lane as i64) as u64,
        distance_mm,
        score,
    ];
    for val in inputs {
        for shift in (0..64).step_by(8) {
            let byte = ((val >> shift) & 0xff) as u8;
            hash ^= byte as u64;
            hash = hash.wrapping_mul(0x100000001b3);
        }
    }
    hash
}

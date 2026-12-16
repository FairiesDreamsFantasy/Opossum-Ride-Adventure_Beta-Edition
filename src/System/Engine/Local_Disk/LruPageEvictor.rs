/// Local Disk LRU Page Eviction Policy in Rust

pub fn evict_lru_slot(last_access_ticks: &[u64]) -> Option<usize> {
    let mut oldest_idx = None;
    let mut oldest_tick = u64::MAX;
    for (idx, &tick) in last_access_ticks.iter().enumerate() {
        if tick < oldest_tick {
            oldest_tick = tick;
            oldest_idx = Some(idx);
        }
    }
    oldest_idx
}

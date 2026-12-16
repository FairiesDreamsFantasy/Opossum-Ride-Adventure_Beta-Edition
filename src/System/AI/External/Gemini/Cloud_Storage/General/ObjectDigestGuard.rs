// SPDX-License-Identifier: Apache-2.0
// Opossum Ride Adventure - Gemini Cloud Storage Content-Addressed Key & Quota Guard (Rust)

pub fn fnv1a_object_digest(bucket: &str, object_name: &str) -> u64 {
    let mut hash: u64 = 0xcbf29ce484222325;
    for b in bucket.as_bytes().iter().chain(b"/").chain(object_name.as_bytes()) {
        hash ^= *b as u64;
        hash = hash.wrapping_mul(0x100000001b3);
    }
    hash
}

pub fn fits_storage_budget(current_bytes: u64, incoming_bytes: u64, quota_bytes: u64) -> bool {
    current_bytes.saturating_add(incoming_bytes) <= quota_bytes
}

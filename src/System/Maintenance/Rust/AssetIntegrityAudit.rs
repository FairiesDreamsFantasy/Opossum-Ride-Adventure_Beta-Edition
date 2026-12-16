/// Asset Manifest Integrity Auditor in Rust

#[derive(Clone, Debug)]
pub struct AssetRecord {
    pub id_hash: u64,
    pub expected_crc32: u32,
    pub actual_crc32: u32,
    pub byte_size: u64,
}

pub fn audit_corrupt_assets(records: &[AssetRecord]) -> usize {
    records
        .iter()
        .filter(|r| r.expected_crc32 != r.actual_crc32 || r.byte_size == 0)
        .count()
}

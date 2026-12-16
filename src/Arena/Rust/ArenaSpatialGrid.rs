// SPDX-License-Identifier: Apache-2.0
// Opossum Ride Adventure - Arena Spatial Partitioning Hash Grid (Rust)

use std::collections::HashMap;

#[derive(Debug, Clone, Copy, PartialEq, Eq, Hash)]
pub struct CellKey {
    pub cx: i32,
    pub cz: i32,
}

#[derive(Debug)]
pub struct ArenaSpatialGrid {
    cell_size: f64,
    buckets: HashMap<CellKey, Vec<u64>>,
}

impl ArenaSpatialGrid {
    pub fn new(cell_size: f64) -> Self {
        Self {
            cell_size: if cell_size > 0.1 { cell_size } else { 10.0 },
            buckets: HashMap::new(),
        }
    }

    pub fn insert(&mut self, entity_id: u64, x: f64, z: f64) {
        let key = CellKey {
            cx: (x / self.cell_size).floor() as i32,
            cz: (z / self.cell_size).floor() as i32,
        };
        self.buckets.entry(key).or_default().push(entity_id);
    }

    pub fn query_cell(&self, x: f64, z: f64) -> &[u64] {
        let key = CellKey {
            cx: (x / self.cell_size).floor() as i32,
            cz: (z / self.cell_size).floor() as i32,
        };
        self.buckets.get(&key).map(|v| v.as_slice()).unwrap_or(&[])
    }
}

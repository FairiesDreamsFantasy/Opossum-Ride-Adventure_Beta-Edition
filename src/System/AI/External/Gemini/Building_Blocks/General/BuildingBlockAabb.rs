// SPDX-License-Identifier: Apache-2.0
// Opossum Ride Adventure - Gemini Building Blocks AABB & Volume Packing (Rust)

#[derive(Debug, Clone, Copy)]
pub struct BlockAabb {
    pub min_x: f64,
    pub min_y: f64,
    pub min_z: f64,
    pub max_x: f64,
    pub max_y: f64,
    pub max_z: f64,
}

impl BlockAabb {
    pub fn intersects(&self, other: &Self) -> bool {
        self.min_x <= other.max_x && self.max_x >= other.min_x &&
        self.min_y <= other.max_y && self.max_y >= other.min_y &&
        self.min_z <= other.max_z && self.max_z >= other.min_z
    }

    pub fn volume(&self) -> f64 {
        (self.max_x - self.min_x).max(0.0) *
        (self.max_y - self.min_y).max(0.0) *
        (self.max_z - self.min_z).max(0.0)
    }
}

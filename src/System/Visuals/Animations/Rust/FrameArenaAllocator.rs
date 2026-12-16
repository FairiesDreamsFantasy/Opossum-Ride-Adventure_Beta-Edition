// SPDX-License-Identifier: Apache-2.0
// Opossum Ride Adventure - Ring Frame Animation Arena Allocator (Rust)

pub struct FrameSlice {
    pub ptr_bytes: usize,
    pub len_floats: usize,
}

pub struct FrameArenaAllocator {
    slab: Vec<f32>,
    cursor: usize,
}

impl FrameArenaAllocator {
    pub fn new(capacity_floats: usize) -> Self {
        Self {
            slab: vec![0.0; capacity_floats.max(256)],
            cursor: 4,
        }
    }

    pub fn allocate(&mut self, len: usize) -> FrameSlice {
        let clamped = len.max(1).min(self.slab.len() - 4);
        if self.cursor + clamped > self.slab.len() {
            self.cursor = 4;
        }
        let start = self.cursor;
        self.cursor += clamped;
        FrameSlice {
            ptr_bytes: start * std::mem::size_of::<f32>(),
            len_floats: clamped,
        }
    }
}

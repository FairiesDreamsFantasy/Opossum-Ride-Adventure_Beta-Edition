// SPDX-License-Identifier: Apache-2.0
// Opossum Ride Adventure - Sound Audio Buffer Ownership Registry (Rust)

use std::collections::HashMap;

pub struct AudioSlot {
    pub owner: String,
    pub samples: Vec<f32>,
    pub mutably_locked: bool,
}

#[derive(Default)]
pub struct AudioOwnershipPool {
    slots: HashMap<String, AudioSlot>,
}

impl AudioOwnershipPool {
    pub fn claim(&mut self, buffer_id: &str, owner: &str, capacity: usize) -> bool {
        if let Some(slot) = self.slots.get(buffer_id) {
            return !slot.mutably_locked && slot.owner == owner;
        }
        self.slots.insert(
            buffer_id.to_string(),
            AudioSlot {
                owner: owner.to_string(),
                samples: vec![0.0; capacity.max(64)],
                mutably_locked: true,
            },
        );
        true
    }

    pub fn release(&mut self, buffer_id: &str, owner: &str) -> bool {
        match self.slots.get(buffer_id) {
            Some(s) if s.owner == owner => {
                self.slots.remove(buffer_id);
                true
            }
            _ => false,
        }
    }
}

// SPDX-License-Identifier: Apache-2.0
// Opossum Ride Adventure - Fauna Ownership & Borrow Guard Kernel (Rust)

use std::collections::HashMap;

#[derive(Debug, Clone, Copy, PartialEq, Eq)]
pub enum BorrowMode {
    Unlocked,
    Shared(usize),
    Exclusive,
}

#[derive(Debug, Default)]
pub struct FaunaBorrowRegistry {
    locks: HashMap<String, BorrowMode>,
}

impl FaunaBorrowRegistry {
    pub fn new() -> Self {
        Self { locks: HashMap::new() }
    }

    pub fn acquire_exclusive(&mut self, entity_id: &str) -> bool {
        match self.locks.get(entity_id).copied().unwrap_or(BorrowMode::Unlocked) {
            BorrowMode::Unlocked => {
                self.locks.insert(entity_id.to_string(), BorrowMode::Exclusive);
                true
            }
            _ => false,
        }
    }

    pub fn acquire_shared(&mut self, entity_id: &str) -> bool {
        match self.locks.get(entity_id).copied().unwrap_or(BorrowMode::Unlocked) {
            BorrowMode::Unlocked => {
                self.locks.insert(entity_id.to_string(), BorrowMode::Shared(1));
                true
            }
            BorrowMode::Shared(n) => {
                self.locks.insert(entity_id.to_string(), BorrowMode::Shared(n + 1));
                true
            }
            BorrowMode::Exclusive => false,
        }
    }

    pub fn release(&mut self, entity_id: &str) -> bool {
        match self.locks.get(entity_id).copied() {
            Some(BorrowMode::Exclusive) | Some(BorrowMode::Shared(1)) => {
                self.locks.insert(entity_id.to_string(), BorrowMode::Unlocked);
                true
            }
            Some(BorrowMode::Shared(n)) if n > 1 => {
                self.locks.insert(entity_id.to_string(), BorrowMode::Shared(n - 1));
                true
            }
            _ => false,
        }
    }
}

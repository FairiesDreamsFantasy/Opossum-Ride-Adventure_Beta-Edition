// @license
// SPDX-License-Identifier: Apache-2.0
//! Opossum Ride Adventure - Rust Memory Safety & Borrow Checker Simulator
//! Rust 2021 Edition Implementation

use std::collections::HashMap;

#[derive(Debug, Clone)]
pub struct MemoryBlock<T> {
    pub ptr: usize,
    pub data: T,
    pub owner_id: String,
}

#[derive(Debug, Clone)]
pub struct ActiveBorrow {
    pub borrower_id: String,
    pub is_mutable: bool,
    pub expires_tick: u64,
}

pub struct BorrowCheckerSimulator<T> {
    memory: HashMap<usize, MemoryBlock<T>>,
    borrows: HashMap<usize, Vec<ActiveBorrow>>,
    next_ptr: usize,
    current_tick: u64,
}

impl<T: Clone> BorrowCheckerSimulator<T> {
    pub fn new() -> Self {
        Self {
            memory: HashMap::new(),
            borrows: HashMap::new(),
            next_ptr: 0x1000,
            current_tick: 0,
        }
    }

    pub fn allocate(&mut self, data: T, owner_id: &str) -> usize {
        let ptr = self.next_ptr;
        self.next_ptr += 0x10;
        self.memory.insert(ptr, MemoryBlock {
            ptr,
            data,
            owner_id: owner_id.to_string(),
        });
        self.borrows.insert(ptr, Vec::new());
        ptr
    }

    pub fn borrow_immutable(&mut self, ptr: usize, borrower_id: &str, duration: u64) -> Result<&T, &'static str> {
        let tick = self.current_tick;
        if let Some(borrow_list) = self.borrows.get_mut(&ptr) {
            borrow_list.retain(|b| b.expires_tick > tick);
            if borrow_list.iter().any(|b| b.is_mutable) {
                return Err("Cannot borrow immutably while a mutable reference is active");
            }
            borrow_list.push(ActiveBorrow {
                borrower_id: borrower_id.to_string(),
                is_mutable: false,
                expires_tick: tick + duration,
            });
            self.memory.get(&ptr).map(|b| &b.data).ok_or("Pointer not found")
        } else {
            Err("Pointer not found")
        }
    }

    pub fn tick(&mut self) {
        self.current_tick += 1;
    }
}

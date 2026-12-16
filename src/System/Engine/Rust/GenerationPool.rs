/// Thread-Safe Fixed-Slot Generation Handle Pool in Rust

#[derive(Clone, Copy, Debug, PartialEq, Eq)]
pub struct SlotHandle {
    pub index: u32,
    pub generation: u32,
}

pub struct GenerationAllocator {
    generations: Vec<u32>,
    alive: Vec<bool>,
    free_list: Vec<u32>,
}

impl GenerationAllocator {
    pub fn new() -> Self {
        Self {
            generations: Vec::new(),
            alive: Vec::new(),
            free_list: Vec::new(),
        }
    }

    pub fn alloc(&mut self) -> SlotHandle {
        if let Some(idx) = self.free_list.pop() {
            let i = idx as usize;
            self.alive[i] = true;
            return SlotHandle { index: idx, generation: self.generations[i] };
        }
        let idx = self.generations.len() as u32;
        self.generations.push(1);
        self.alive.push(true);
        SlotHandle { index: idx, generation: 1 }
    }

    pub fn free(&mut self, handle: SlotHandle) -> bool {
        let i = handle.index as usize;
        if i >= self.alive.len() || !self.alive[i] || self.generations[i] != handle.generation {
            return false;
        }
        self.alive[i] = false;
        self.generations[i] = self.generations[i].wrapping_add(1);
        self.free_list.push(handle.index);
        true
    }
}

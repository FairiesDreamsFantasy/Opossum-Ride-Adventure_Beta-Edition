/// Real-time Chat Thread Ring Buffer & Rate Guard in Rust

#[derive(Clone, Debug)]
pub struct ChatMessageMeta {
    pub timestamp_ms: u64,
    pub sender_hash: u64,
    pub byte_len: usize,
}

pub struct ChatHistoryRing {
    capacity: usize,
    entries: Vec<ChatMessageMeta>,
    head: usize,
}

impl ChatHistoryRing {
    pub fn new(capacity: usize) -> Self {
        let cap = capacity.max(1);
        Self {
            capacity: cap,
            entries: Vec::with_capacity(cap),
            head: 0,
        }
    }

    pub fn push(&mut self, msg: ChatMessageMeta) {
        if self.entries.len() < self.capacity {
            self.entries.push(msg);
        } else {
            self.entries[self.head] = msg;
            self.head = (self.head + 1) % self.capacity;
        }
    }

    pub fn messages_since(&self, sender_hash: u64, cutoff_ms: u64) -> usize {
        self.entries
            .iter()
            .filter(|m| m.sender_hash == sender_hash && m.timestamp_ms >= cutoff_ms)
            .count()
    }

    pub fn total_bytes(&self) -> usize {
        self.entries.iter().map(|m| m.byte_len).sum()
    }
}

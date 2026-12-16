// SPDX-License-Identifier: Apache-2.0
// Opossum Ride Adventure - Gemini Security Anti-Bot Token Bucket Limiter (Rust)

#[derive(Debug, Clone)]
pub struct TokenBucket {
    tokens: f64,
    capacity: f64,
    refill_per_sec: f64,
    last_time_sec: f64,
}

impl TokenBucket {
    pub fn new(capacity: f64, refill_per_sec: f64, now_sec: f64) -> Self {
        Self {
            tokens: capacity,
            capacity,
            refill_per_sec,
            last_time_sec: now_sec,
        }
    }

    pub fn try_consume(&mut self, amount: f64, now_sec: f64) -> bool {
        let elapsed = (now_sec - self.last_time_sec).max(0.0);
        self.tokens = (self.tokens + elapsed * self.refill_per_sec).min(self.capacity);
        self.last_time_sec = now_sec;
        if self.tokens >= amount {
            self.tokens -= amount;
            true
        } else {
            false
        }
    }
}

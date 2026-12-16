/// Multi-Frame Switch Debouncer & Edge Detector in Rust

#[derive(Clone, Copy, Debug)]
pub struct SwitchDebouncer {
    state: bool,
    stable_ticks: u8,
    threshold_ticks: u8,
}

impl SwitchDebouncer {
    pub fn new(threshold_ticks: u8) -> Self {
        Self {
            state: false,
            stable_ticks: 0,
            threshold_ticks: threshold_ticks.max(1),
        }
    }

    pub fn update(&mut self, raw_pressed: bool) -> (bool, bool, bool) {
        let prev = self.state;
        if raw_pressed == self.state {
            self.stable_ticks = 0;
        } else {
            self.stable_ticks = self.stable_ticks.saturating_add(1);
            if self.stable_ticks >= self.threshold_ticks {
                self.state = raw_pressed;
                self.stable_ticks = 0;
            }
        }
        let rising = !prev && self.state;
        let falling = prev && !self.state;
        (self.state, rising, falling)
    }
}

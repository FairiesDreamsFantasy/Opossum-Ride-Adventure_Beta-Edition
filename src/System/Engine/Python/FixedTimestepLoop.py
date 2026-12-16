"""Deterministic fixed-timestep accumulator and spiral-of-death cap."""


class FixedStepScheduler:
    def __init__(self, fixed_dt: float = 1.0 / 60.0, max_frame_dt: float = 0.25) -> None:
        self.fixed_dt = max(1e-4, fixed_dt)
        self.max_frame_dt = max(self.fixed_dt, max_frame_dt)
        self.accumulator = 0.0
        self.total_steps = 0

    def advance(self, raw_dt: float) -> tuple[int, float]:
        clamped = min(self.max_frame_dt, max(0.0, raw_dt))
        self.accumulator += clamped
        steps = 0
        while self.accumulator >= self.fixed_dt:
            self.accumulator -= self.fixed_dt
            steps += 1
            self.total_steps += 1
        alpha = self.accumulator / self.fixed_dt
        return steps, alpha

// SPDX-License-Identifier: Apache-2.0
// Opossum Ride Adventure - World Atmospheric Weather Particle Ring Buffer (Rust)

#[derive(Debug, Clone, Copy)]
pub struct WeatherParticle {
    pub x: f32,
    pub y: f32,
    pub z: f32,
    pub vy: f32,
}

pub struct WeatherParticleRing {
    particles: Vec<WeatherParticle>,
    cursor: usize,
}

impl WeatherParticleRing {
    pub fn new(capacity: usize) -> Self {
        Self {
            particles: Vec::with_capacity(capacity),
            cursor: 0,
        }
    }

    pub fn push(&mut self, p: WeatherParticle, max_capacity: usize) {
        if self.particles.len() < max_capacity {
            self.particles.push(p);
        } else if max_capacity > 0 {
            self.particles[self.cursor % max_capacity] = p;
            self.cursor = (self.cursor + 1) % max_capacity;
        }
    }

    pub fn step_gravity(&mut self, dt: f32, wind_x: f32) {
        for p in &mut self.particles {
            p.x += wind_x * dt;
            p.y += p.vy * dt;
        }
    }
}
